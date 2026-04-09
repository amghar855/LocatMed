# 🏥 LocatMed - Project Memory & Context

## 🎯 Project Vision
- **Concept**: SaaS for Pharmacists + Search Engine for Citizens in Tangier.
- **Slogan**: "La santé de vos proches n'attend pas"
- **Logo**: Uses Sky Blue (#00AEEF) and Leaf Green (#8DC63F).

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router).
- **Database**: SQLite (local) via Prisma ORM.
- **UI**: Tailwind CSS + Stitch UI + Framer Motion.
- **Auth**: Auth.js (NextAuth) with Pharmacy-User relation.

## 📊 Data Progress (Tanger Focus)
- **Pharmacies**: 158 real pharmacies from `dim_pharmacie.csv`.
- **Medications**: 2,839 items from `dim_medicament.csv`.
- **Inventory**: 19,140 simulated stock records.

## 🏗 Current Architecture
- `/app/page.tsx`: Interactive Landing Page (Stitch Design).
- `/app/search/page.tsx`: Citizen Search (SWR, Google Maps Directions).
- `/app/dashboard/`: Protected area for pharmacists to manage their specific stock.
- `/api/medications/search`: Search logic joining Medication & Inventory.

## 🚧 Status & Next Steps
- [x] Database Schema & Migrations.
- [x] Data Seeding (Tanger data loaded).
- [x] Authentication & Middleware.
- [x] Basic Citizen Search UI.
- [x] Pharmacist Analytics (Charts).
- [ ] **Current Task**: Stock CRUD and related pharmacist workflows.
