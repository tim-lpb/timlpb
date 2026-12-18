import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keystatic's GitHub mode runs the admin UI on 127.0.0.1 instead of localhost.
  // Next.js blocks dev scripts for other origins, which leaves /keystatic blank.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
