import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Audio blobs are posted to /api/transcribe as multipart form data. A
  // two-minute Opus answer is a few hundred kilobytes, well inside Vercel's
  // request body limit, so no override is needed here.
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg"],
};

export default nextConfig;
