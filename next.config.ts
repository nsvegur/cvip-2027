import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    const r = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      r("/about", "/"),
      r("/venue-and-travel/indore-tours-information", "/venue-and-travel/places-to-visit-in-indore"),
      r("/program", "/keynotes"),
      r("/contact", "/#contact"),
      r("/committee", "/committee/organizing-committee"),
      r("/venue", "/venue-and-travel/conference-venue"),
      r("/call-for-papers", "/calls/call-for-papers"),
      r("/important-dates", "/submission/important-dates"),
      r("/sponsorship", "/sponsorship/call-for-sponsors"),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
