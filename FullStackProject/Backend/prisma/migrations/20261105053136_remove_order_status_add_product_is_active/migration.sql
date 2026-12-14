ALTER TABLE "orders" DROP COLUMN "status";

ALTER TABLE "products"
ADD COLUMN "is_active" BOOLEAN NOT NULL DEFAULT true;