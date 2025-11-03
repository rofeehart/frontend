/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "developers.google.com",
        port: "",
        pathname: "/static/focus/images/**", // You can make this more general if needed, e.g., '/**'
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.pinterest.com",
        port: "",
        pathname: "/**",
      },
      // If you have other external image sources (e.g., from your backend, or other CDNs),
      // you will need to add their hostnames here as well.
    ],
  },
};

module.exports = nextConfig;
