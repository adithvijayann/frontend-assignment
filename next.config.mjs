/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["placehold.co"],
    dangerouslyAllowSVG: true, //  allow SVG images
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;", // safety
  },
};

export default nextConfig;
