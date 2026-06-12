import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 모노레포 루트 명시 — 홈 디렉토리의 떠돌이 lockfile 오인 방지
  turbopack: {
    root: path.join(__dirname, "../.."),
  },
};

export default nextConfig;
