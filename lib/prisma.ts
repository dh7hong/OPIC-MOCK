import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const databaseConfigured = Boolean(process.env.DATABASE_URL);

// Next.js dev server hot-reloads modules; without the global cache every reload
// opens a new pool and Neon starts refusing connections.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set, so the database cannot be reached. See .env.example.",
    );
  }

  const adapter = new PrismaPg({
    connectionString,
    // Serverless invocations are short-lived; a small pool that retires idle
    // connections quickly keeps Neon's connection limit happy.
    max: 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 15_000,
  });

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

function getClient(): PrismaClient {
  if (!globalForPrisma.prisma) globalForPrisma.prisma = createClient();
  return globalForPrisma.prisma;
}

/**
 * Lazy proxy. Pages that render without a database configured still import
 * this module, so the client must not be constructed until it is actually
 * queried — otherwise a missing DATABASE_URL throws at import time and takes
 * down pages that were about to show a friendly setup message.
 */
export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getClient() as unknown as Record<string | symbol, unknown>;
    const value = client[prop];
    return typeof value === "function" ? value.bind(client) : value;
  },
});
