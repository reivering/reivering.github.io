import type { NextConfig } from "next";

// Plain static files in out/, so it can be hosted anywhere (Vercel, Netlify, Cloudflare Pages, any web server).
const config: NextConfig = { output: "export", images: { unoptimized: true } };

export default config;
