import type { NextConfig } from "next";

const portfolioToWork: Readonly<Record<string, string>> = {
  "61saga-branded-e-commerce-and-lifestyle-website": "saga",
  "eubiq-innovative-product-website": "eubiq",
  "powertrack-technology-solutions-website": "powertrack",
  "61dxb-creative-and-lifestyle-brand-website": "61dxb",
  "edificio-cmi-construction-management-website": "edificio-construction",
  "abhimgaao-abhi-mangao-kirana": "abhimgaao",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  poweredByHeader: false,
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  async redirects() {
    return [
      { source: "/portfolio", destination: "/work", permanent: true },
      ...Object.entries(portfolioToWork).map(([oldSlug, slug]) => ({
        source: `/portfolio/${oldSlug}`,
        destination: `/work/${slug}`,
        permanent: true,
      })),
      { source: "/portfolio/:slug", destination: "/work", permanent: true },
      { source: "/blogs", destination: "/insights", permanent: true },
      { source: "/blogs/:slug", destination: "/insights/:slug", permanent: true },
      // The old catalogue page and its PDF were the service catalogue.
      { source: "/catalogue", destination: "/services", permanent: true },
      { source: "/images/pixelkrafts.pdf", destination: "/services", permanent: true },
      { source: "/services/white-label", destination: "/white-label", permanent: true },
      { source: "/studio/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
