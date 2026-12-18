import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client and Independent mandates are now a single Our Work page.
  async redirects() {
    return [
      { source: "/services", destination: "/", permanent: true },
      { source: "/our-work/client-mandate", destination: "/our-work", permanent: true },
      { source: "/our-work/independent-mandate", destination: "/our-work", permanent: true },
    ];
  },
  images: {
    // Photography on the GCC Solutions page is served from Unsplash.
    remotePatterns: [new URL("https://images.unsplash.com/**")],
  },
};

export default nextConfig;
