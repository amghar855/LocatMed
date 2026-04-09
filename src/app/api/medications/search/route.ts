import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
  }

  try {
    const medications = await prisma.medication.findMany({
      where: {
        OR: [
          { name_fr: { contains: query } },
          { barcode: { equals: query } } // Using equals for barcode is usually more accurate, but contains works if partials are expected. Let's use contains for flexibility.
        ]
      },
      include: {
        inventory: {
          where: {
            quantity: { gt: 0 }
          },
          include: {
            pharmacy: {
              select: {
                id: true,
                name_fr: true,
                name_ar: true,
                address: true,
                latitude: true,
                longitude: true,
                is_garde: true,
                phone: true,
                open_time: true,
                close_time: true
              }
            }
          }
        }
      },
      take: 50
    });

    // To respect "Only return pharmacies that have quantity > 0", Prisma already filters the nested inventory array.
    // So medications where nobody has it > 0 will have `inventory: []`.
    // If you only want to return medications that are actually available AT LEAST SOMEWHERE:
    const availableMedications = medications.filter(med => med.inventory.length > 0);

    return NextResponse.json({ data: availableMedications });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
