import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // ISR Cache
  // cacheHandler: require.resolve("./cache-handler.js"),

  // use Cache;
  cacheHandlers: {
    default: require.resolve("./cache-handlers/redis-handler.js"),
    remote: require.resolve("./cache-handlers/redis-handler.js"),
  },
};

export default nextConfig;
