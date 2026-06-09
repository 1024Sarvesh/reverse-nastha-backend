-- AlterTable
ALTER TABLE "users" ADD COLUMN     "otp" TEXT,
ALTER COLUMN "otpcreated_at" DROP NOT NULL;
