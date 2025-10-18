/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: "adroit.education"
      },
      {
        protocol: 'https',
        hostname: "adroitlive.blob.core.windows.net"
      },
    ],
  },
}


export default nextConfig;
