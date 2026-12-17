import "server-only";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

console.log("[db] TURSO_DATABASE_URL present:", Boolean(url), "prefix:", url?.slice(0, 10));
console.log("[db] TURSO_AUTH_TOKEN present:", Boolean(authToken));

if (!url) {
  throw new Error("Missing TURSO_DATABASE_URL environment variable.");
}

if (!url.startsWith("libsql://") && !url.startsWith("https://")) {
  throw new Error(`Invalid TURSO_DATABASE_URL protocol: ${url.slice(0, 12)}`);
}
const adapter = new PrismaLibSQL({
  url,
  authToken,
});

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
