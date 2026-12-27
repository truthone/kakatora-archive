const maintenance = process.env.VERCEL_ENV === 'preview' && process.env.MAINTENANCE_MODE === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: '**.youtube.com',
  //       port: '',
  //     },
  //     {
  //       protocol: 'https',
  //       hostname: '**.ytimg.com',
  //       port: '',
  //     },
  //     {
  //       protocol: 'https',
  //       hostname: 'image.cine21.com',
  //       port: '',
  //     },
  //     {
  //       protocol: 'https',
  //       hostname: 'drive.google.com',
  //       port: '',
  //     }
  //   ],
  images: {
    // The built-in optimizer can handle requests independently of middleware.
    unoptimized: maintenance,
    remotePatterns: maintenance ? [] : [
      {
        protocol: 'https',
        hostname: '**', // 모든 도메인 허용
      },
    ],
  }
};

export default nextConfig;
