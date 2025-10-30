/** //@type {import('next').NextConfig} */
//const nextConfig = {}

//module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co', // izinkan semua domain Supabase
      },
    ],
  },
};

module.exports = nextConfig;


