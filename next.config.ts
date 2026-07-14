import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      // Old routes retired during the rebuild -> their content's new home
      { source: "/intel", destination: "/r/filestream-weekend", permanent: true },
      { source: "/work", destination: "/r/pre-call-briefing", permanent: true },
      // Retired services page -> booking
      { source: "/work-with-me", destination: "https://book.adamhafner.com", permanent: false },
      // Force apex: www.adamhafner.com -> adamhafner.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.adamhafner.com" }],
        destination: "https://adamhafner.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
