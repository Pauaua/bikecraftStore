-- AlterTable
ALTER TABLE "contact_messages" ADD COLUMN     "phone" TEXT;

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "featured" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "services" ADD COLUMN     "featured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "subtitle" TEXT;
