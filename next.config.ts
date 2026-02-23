import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/Mobile-Auto-Detailing',
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lakelandceramiccoating.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ocaladetailing.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "totalpackagedetailing.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.totalpackagedetailing.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i0.wp.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.leadconnectorhq.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "wallpaperflare.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "mycarwash2go.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "thefoat.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "deluxecarwash.com.au",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.squarespace-cdn.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "c1.wallpaperflare.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  output: "export",
  transpilePackages: ["motion"],
  webpack: (config, { dev }) => {
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === "true") {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
