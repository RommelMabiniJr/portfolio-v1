import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static output keeps hosting simple and inexpensive on Vercel.
  // Avoid server-only features (cookies, request-dependent rendering, API routes)
  // unless you intentionally remove this setting later.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
