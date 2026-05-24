import type { NextConfig } from "next";

/** Next.js 앱 전역 설정 */
const nextConfig: NextConfig = {
  images: {
    // Firebase Storage 등 외부 이미지 도메인 허용
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
