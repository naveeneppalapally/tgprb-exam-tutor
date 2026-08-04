import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/tgprb-exam-tutor" : "",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "localhost:3000",
    "127.0.0.1:3000",
    "192.168.1.2:3000",
    "192.168.1.6:3000",
    "192.168.1.2",
    "192.168.1.6",
  ],
};

export default nextConfig;
