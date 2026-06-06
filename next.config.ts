import type { NextConfig } from "next";

const isProd = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/gpumpkin2" : "",
  trailingSlash: true,
  allowedDevOrigins: ["192.168.0.12", "192.168.1.*", "10.*", "172.16.*"],
};

export default nextConfig;
