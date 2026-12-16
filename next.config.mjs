/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Next 14 needs this flag to run instrumentation.ts (PostHog log export).
  experimental: { instrumentationHook: true },
  // Lint is intentionally not a build gate: this test site has a lot of
  // hand-written copy and deliberate <img> usage. Type-checking still runs.
  eslint: { ignoreDuringBuilds: true },
  // Most images on this site use plain <img> tags (cleaner DOM for autocapture
  // testing). `unoptimized` ensures any next/image usage also renders a plain
  // <img> and never depends on a Netlify image function.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
