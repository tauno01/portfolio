import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/projects/production-management",
        destination: "/projects/aluteras-production-planner",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
