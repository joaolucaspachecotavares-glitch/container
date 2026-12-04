/** Paginas antigas do studio (Compacto e Duo eram o mesmo container de 20 m²). */
const LEGACY_STUDIOS = ["studio-compacto", "studio-duo"];
const LOCALE_PREFIXES = ["", "/es", "/en"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return LOCALE_PREFIXES.flatMap((prefix) =>
      LEGACY_STUDIOS.map((old) => ({
        source: `${prefix}/studios/${old}`,
        destination: `${prefix}/studios/studio-20m2`,
        statusCode: 301,
      })),
    );
  },
};

export default nextConfig;
