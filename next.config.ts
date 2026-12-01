import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photography on the GCC Solutions page is served from Unsplash.
    remotePatterns: [new URL("https://images.unsplash.com/**")],
  },
};

export default nextConfig;
