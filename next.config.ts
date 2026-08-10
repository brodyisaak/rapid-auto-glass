import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { compileRedirects } from "./lib/seo/redirects";
import { features } from "./config/features";
import { publicRoutes } from "./config/routes";

const csv = readFileSync(join(process.cwd(), "seo/redirect-map.csv"), "utf8");
const compiled = compileRedirects(csv, features, publicRoutes.map((route) => route.path));
const isDevelopment = process.env.NODE_ENV === "development";
const isProductionDeployment = process.env.VERCEL_ENV === "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  `style-src 'self'${isDevelopment ? " 'unsafe-inline'" : ""}`,
  `script-src 'self'${isDevelopment ? " 'unsafe-inline' 'unsafe-eval'" : ""}`,
  "connect-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isProductionDeployment
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { sri: { algorithm: "sha384" } },
  async redirects() {
    return compiled.redirects.map(({ source, destination }) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
