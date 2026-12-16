import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "@prisma/adapter-libsql",
    "@libsql/client",
    "@libsql/core",
    "@libsql/isomorphic-fetch",
  ],
  webpack(config) {
    config.module.rules.push({
      test: /\.d\.ts$/,
      type: "asset/source",
    });

    return config;
  },
};

export default nextConfig;