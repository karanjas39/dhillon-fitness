import { Pool } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";

export function getPrisma(connectionString: string) {
  const pool = new Pool({ connectionString });
  return new PrismaClient({ adapter: new PrismaNeon(pool) });
}
