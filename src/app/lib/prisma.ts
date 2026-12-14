import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL must be set to initialize Prisma.");
}

const adapter = new PrismaMariaDb(databaseUrl);

declare global {
  var prismaDb: PrismaClient | undefined;
}

export const prisma =
  globalThis.prismaDb ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalThis.prismaDb = prisma;
}