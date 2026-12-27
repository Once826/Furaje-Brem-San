import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:locale/produse", destination: "/:locale/products", permanent: true },
      { source: "/:locale/produse/:slug", destination: "/:locale/products/:slug", permanent: true },
      { source: "/:locale/distribuitor", destination: "/:locale/distributors", permanent: true },
      { source: "/:locale/termeni", destination: "/:locale/terms", permanent: true },
      { source: "/:locale/confidentialitate", destination: "/:locale/privacy", permanent: true },
      { source: "/:locale/cookie-uri", destination: "/:locale/cookies", permanent: true },
    ];
  },
};

export default nextConfig;
