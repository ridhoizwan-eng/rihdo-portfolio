import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 menghasilkan folder `out/` berisi HTML statis —
 * untuk pratinjau cepat tanpa server. Pengembangan biasa tidak terpengaruh.
 */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport
    ? { output: "export", images: { unoptimized: true } }
    : { cacheComponents: true, partialPrefetching: true }),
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
