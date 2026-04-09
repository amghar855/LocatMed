import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { createClient } from '@libsql/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import bcrypt from 'bcryptjs';

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./dev.db';
}

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Starting seed process...');
  const pharmacyMap = new Map<number, string>();
  const medicationMap = new Map<number, string>();

  // Parse Pharmacies
  console.log('Seeding Pharmacies and Users...');
  const rawPharms: any[] = parse(fs.readFileSync(path.join(process.cwd(), 'data/dim_pharmacie.csv'), 'utf8'), { columns: true, skip_empty_lines: true });

  let countP = 0;
  for (const row of rawPharms) {
    const pharmacieId = parseInt(row.pharmacie_id);
    const name = row.name;
    const splitIndex = name.search(/[\u0600-\u06FF]/);
    let name_fr = name;
    let name_ar = null;
    
    if (splitIndex !== -1) {
      name_fr = name.substring(0, splitIndex).trim();
      name_ar = name.substring(splitIndex).trim();
    }
    if (!name_ar) name_ar = name_fr;

    const created = await prisma.pharmacy.upsert({
      where: { license_number: `LI-${pharmacieId}` },
      update: {},
      create: {
        name_fr,
        name_ar,
        license_number: `LI-${pharmacieId}`,
        address: row.address || 'Unknown',
        city: 'Tanger',
        phone: '+212000000000',
        latitude: parseFloat(row.lat) || null,
        longitude: parseFloat(row.lon) || null,
        open_time: row.open_time || null,
        close_time: row.close_time || null,
      }
    });

    const email = `${pharmacieId}@locatmed.ma`;
    const password = await bcrypt.hash('password123', 10);
    await prisma.user.upsert({
      where: { email },
      update: {
        pharmacyId: created.id,
      },
      create: {
        email,
        password,
        name: `Pharmacist ${created.name_fr}`,
        role: 'PHARMACIST',
        pharmacyId: created.id,
      }
    });

    pharmacyMap.set(pharmacieId, created.id);
    countP++;
  }
  console.log(`Seeded ${countP} pharmacies and users.`);

  // Parse Medications
  console.log('Seeding Medications...');
  const rawMeds: any[] = parse(fs.readFileSync(path.join(process.cwd(), 'data/dim_medicament.csv'), 'utf8'), { columns: true, skip_empty_lines: true });

  let medIndex = 1;
  let countM = 0;
  
  // Use createMany for speed if we don't need IDs? But we need IDs mapped to index. So we do it sequentially.
  // Wait, Prisma doesn't return created IDs with createMany (except on Postgres). We are on SQLite, so we must do it sequentially or one by one.
  for (const row of rawMeds) {
    const created = await prisma.medication.upsert({
      where: { barcode: row.code || `NO-CODE-${medIndex}` },
      update: {},
      create: {
        barcode: row.code || `NO-CODE-${medIndex}`,
        name_fr: row.nom || 'Unknown',
        dci: row.dci || null,
        form: row.forme || 'Unknown',
        dosage: row.dosage || null,
      }
    });
    
    medicationMap.set(medIndex, created.id);
    medIndex++;
    countM++;
  }
  console.log(`Seeded ${countM} medications.`);

  // Parse Inventory (Bridge table)
  console.log('Seeding Inventory...');
  const rawStocks: any[] = parse(fs.readFileSync(path.join(process.cwd(), 'data/bridge_stock_pharmacie_rebuilt.csv'), 'utf8'), { columns: true, skip_empty_lines: true });

  const inventories = [];
  for (const row of rawStocks) {
    const pId = pharmacyMap.get(parseInt(row.pharmacie_id));
    const mId = medicationMap.get(parseInt(row.medicament_id));

    if (!pId || !mId) continue;

    let status = 'AVAILABLE';
    switch (row.stock_status) {
      case 'Disponible': status = 'AVAILABLE'; break;
      case 'Indisponible': status = 'OUT_OF_STOCK'; break;
      case 'Stock faible': status = 'LOW_STOCK'; break;
      case 'Sur commande': status = 'ON_ORDER'; break;
      default: status = 'AVAILABLE'; break;
    }
    
    // Some dates might not be properly structured, fallback to current time
    let date = new Date(row.last_update.replace(' ', 'T') + 'Z');
    if (isNaN(date.getTime())) {
      date = new Date();
    }

    inventories.push({
      pharmacy_id: pId,
      medication_id: mId,
      quantity: parseInt(row.quantite) || 0,
      status: status,
      last_confirmed_at: date
    });
  }

  console.log(`Creating ${inventories.length} inventory records. This might take a while...`);
  await prisma.inventory.deleteMany({});
  
  const uniqueInventories = [];
  const seen = new Set();
  for (const inv of inventories) {
    const key = `${inv.pharmacy_id}-${inv.medication_id}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueInventories.push(inv);
    }
  }

  const chunkSize = 500;
  for (let i = 0; i < uniqueInventories.length; i += chunkSize) {
    const chunk = uniqueInventories.slice(i, i + chunkSize);
    await prisma.inventory.createMany({
      data: chunk
    });
  }

  console.log(`Seeded everything successfully.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
