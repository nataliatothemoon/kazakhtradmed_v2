import type { NextConfig } from "next";

// Served at eternalabs.tech/dala-dari by default. Set NEXT_PUBLIC_BASE_PATH to
// "/" (or another "/segment") to run at the root or elsewhere.
function resolveBasePath(): string {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH ?? "/dala-dari").trim();
  const trimmed = raw.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "";
}

const basePath = resolveBasePath();

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  agentRules: false,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    if (!basePath) return [];
    // Standalone deployments (e.g. the *.vercel.app URL) have nothing at "/".
    return [{ source: "/", destination: basePath, basePath: false, permanent: false }];
  },
};

export default nextConfig;
