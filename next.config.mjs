const isDev = process.env.NODE_ENV === "development";

/*
  Security headers for every page and file.
  The Content Security Policy only lets the browser load code, frames and
  connections from this site and the few services it uses:
  - GoHighLevel booking calendar (api.leadconnectorhq.com) and its script (link.msgsndr.com)
  - YouTube video (www.youtube-nocookie.com)
  Adding another outside service (script, iframe, API) means adding its
  address here, or the browser blocks it.
*/
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://link.msgsndr.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.leadconnectorhq.com https://*.msgsndr.com",
  "frame-src https://api.leadconnectorhq.com https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  {
    key: "Permissions-Policy",
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(self "https://api.leadconnectorhq.com")',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // `npm run dev` only: lets a phone on the same Wi-Fi open the dev server by
  // the computer's IP (http://192.168.x.x:3000). Without it Next.js blocks the
  // dev connection, the page never starts its JavaScript and animated text stays hidden.
  allowedDevOrigins: ["192.168.*.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
