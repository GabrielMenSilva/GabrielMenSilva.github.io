import type { NextConfig } from "next";

/**
 * GitHub Pages serve o site em `https://<usuario>.github.io/<repositorio>/`.
 * O workflow de deploy injeta `NEXT_PUBLIC_BASE_PATH` (ex.: "/portfolio").
 * Em desenvolvimento local fica vazio e o site roda na raiz.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
