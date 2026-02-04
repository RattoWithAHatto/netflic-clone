/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  reactStrictMode: true,

  images: {
    domains: [
      "image.tmdb.org",
      "images.unsplash.com"
    ],
  },
};

export default nextConfig;
