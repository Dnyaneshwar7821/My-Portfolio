/** @type {import('next').NextConfig} */
const config = {
  devIndicators: { buildActivity: false },
  poweredByHeader: false,
  images: {
    deviceSizes: [384, 416, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 192, 256, 320],
    formats: ["image/avif", "image/webp"],
  },
  reactStrictMode: true,
  experimental: { cpus: 3 },
}
export default config