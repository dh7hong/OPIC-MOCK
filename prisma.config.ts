import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

// `vercel env pull` writes .env.local, so read that first. dotenv does not
// overwrite variables that are already set, so a real environment variable
// (as on Vercel itself) still wins over both files.
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

/**
 * Prisma 7 reads the migration/introspection connection URL from here rather
 * than from the schema. At runtime the URL reaches the client through the
 * driver adapter in lib/prisma.ts instead.
 *
 * `datasource` is only required by the commands that actually touch a database
 * (`db push`, `migrate`), so it is omitted when DATABASE_URL is absent — that
 * keeps `prisma generate` working during a build on a fresh clone.
 */
const url = process.env.DATABASE_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  ...(url ? { datasource: { url } } : {}),
});
