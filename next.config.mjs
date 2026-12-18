/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 프로필 사진(placehold.co) 외부 이미지 허용
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};

export default nextConfig;
