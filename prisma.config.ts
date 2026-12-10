import "dotenv/config";
import { defineConfig } from "prisma/config";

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
