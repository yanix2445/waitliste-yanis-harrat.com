import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/signup", destination: "/#signup", permanent: false }];
  },
};

export default nextConfig;
