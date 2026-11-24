
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.ts";
import "dotenv/config";

// Create a PostgreSQL adapter using our database URL
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// Create the Prisma Client
const prisma = new PrismaClient({
  adapter,
});

// Export Prisma so other files can use it
export default prisma;
