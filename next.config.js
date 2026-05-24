/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

const nextConfig = {
  output: 'export', // ini yang bener untuk static, bukan 'dynamic'
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: true, // wajib kalau pakai output: 'export'
  },
}

module.exports = withBundleAnalyzer(nextConfig)