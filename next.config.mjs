/** @type {import('next').NextConfig} */
// Protecciones del navegador para todas las páginas
const SEGURIDAD = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" }, // otra web no puede mostrar la nuestra dentro de la suya
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SEGURIDAD }];
  },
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
