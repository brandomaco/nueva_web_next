/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // nextidealab.com es el dominio principal: el .com.pe lleva a la misma página allí
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?nextidealab\\.com\\.pe" }],
        destination: "https://nextidealab.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
