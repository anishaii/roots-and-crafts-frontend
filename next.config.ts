import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // otherwise "npm run dev" creates an AGENTS.md file
  agentRules: false,
  experimental: { agentUpgrade: false },
  // otherwise "npm run dev" prints what people type in the log in form, with their password
  logging: { serverFunctions: false },
  images: {
    qualities: [75, 85], // 85 is used by the large pictures: home hero, log in and sign up
    // craft, maker and product pictures
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" }],
  },
};

export default nextConfig;
