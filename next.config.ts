import type { NextConfig } from "next";

const portfolioToWork: Readonly<Record<string, string>> = {
  "61saga-branded-e-commerce-and-lifestyle-website": "saga",
  "eubiq-innovative-product-website": "eubiq",
  "powertrack-technology-solutions-website": "powertrack",
  "61dxb-creative-and-lifestyle-brand-website": "61dxb",
  "edificio-cmi-construction-management-website": "edificio-construction",
  "abhimgaao-abhi-mangao-kirana": "abhimgaao",
  "jk-global-trade-global-export-and-trading-website": "jk-global-trade",
  "orosilver-premium-jewelry-e-commerce-website": "orosilver",
  "sanatan-gifts-e-commerce-website-development": "sanatan-gifts",
};

// Icons and files the old site served from /images, sent to their new homes so
// bookmarks, old link previews and search results keep working.
const oldAssets: Readonly<Record<string, string>> = {
  "/images/android-chrome-192x192.png": "/icon-192.png",
  "/images/android-chrome-512x512.png": "/icon-512.png",
  "/images/apple-touch-icon.png": "/apple-icon.png",
  "/images/favicon-16x16.png": "/favicon.ico",
  "/images/favicon-32x32.png": "/favicon.ico",
  "/images/site.webmanifest": "/manifest.webmanifest",
  "/images/logopk.png": "/icon-512.png",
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
      ...Object.entries(oldAssets).map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/feed", destination: "/insights", permanent: true },
      { source: "/lander", destination: "/", permanent: true },
      // Solutions became Industries; the browser keeps the #anchor, and each
      // industry and team card on /industries kept its old id.
      { source: "/solutions", destination: "/industries", permanent: true },
      // Careers was retired; people looking for it learn about the company instead.
      { source: "/careers", destination: "/about", permanent: true },
      { source: "/careers/:path*", destination: "/about", permanent: true },
      // The Ludhiana office closed; its page sends visitors to the remaining offices.
      { source: "/locations/ludhiana", destination: "/locations", permanent: true },
      // The Xterra Edze case study was withdrawn.
      { source: "/work/xterra-edze", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
