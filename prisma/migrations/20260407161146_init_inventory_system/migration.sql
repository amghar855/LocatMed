-- CreateTable
CREATE TABLE "Pharmacy" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name_fr" TEXT NOT NULL,
    "name_ar" TEXT NOT NULL,
    "license_number" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "whatsapp" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Medication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name_fr" TEXT NOT NULL,
    "name_ar" TEXT,
    "barcode" TEXT,
    "form" TEXT NOT NULL,
    "dosage" TEXT,
    "is_controlled" BOOLEAN NOT NULL DEFAULT false
);

-- CreateTable
CREATE TABLE "Inventory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "pharmacy_id" TEXT NOT NULL,
    "medication_id" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 0,
    "price" REAL,
    "expiry_date" DATETIME,
    "min_threshold" INTEGER NOT NULL DEFAULT 5,
    "status" TEXT NOT NULL DEFAULT 'AVAILABLE',
    "last_confirmed_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Inventory_pharmacy_id_fkey" FOREIGN KEY ("pharmacy_id") REFERENCES "Pharmacy" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Inventory_medication_id_fkey" FOREIGN KEY ("medication_id") REFERENCES "Medication" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Pharmacy_license_number_key" ON "Pharmacy"("license_number");

-- CreateIndex
CREATE UNIQUE INDEX "Medication_barcode_key" ON "Medication"("barcode");

-- CreateIndex
CREATE UNIQUE INDEX "Inventory_pharmacy_id_medication_id_key" ON "Inventory"("pharmacy_id", "medication_id");
