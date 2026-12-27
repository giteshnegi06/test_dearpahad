import type { NextConfig } from "next";
import { apiOrigin } from "./src/data/env";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF files are smaller at the same look. Browsers that cannot show them get WebP.
    formats: ["image/avif", "image/webp"],
    // Pictures uploaded in the admin panel.
    remotePatterns: [new URL(`${apiOrigin}/uploads/**`)],
    // Next.js loads no pictures from this computer, unless the API runs on it.
    dangerouslyAllowLocalIP: /^(localhost|127\.0\.0\.1)$/.test(
      new URL(apiOrigin).hostname,
    ),
  },
  // Quick Tunnels get a new random subdomain on every run. Dev server only.
  allowedDevOrigins: ["*.trycloudflare.com"],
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
