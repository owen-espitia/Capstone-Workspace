/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
    // Phone photos can exceed the default 10 MB proxy body limit; the backend enforces its own cap (MAX_UPLOAD_MB)
    proxyClientMaxBodySize: "20mb",
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Proxy all /api/* calls to the FastAPI backend so cookies are same-origin.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        // BACKEND_URL is set when building the Docker image (the compose service name); local dev keeps localhost
        destination: `${process.env.BACKEND_URL ?? "http://localhost:8000"}/:path*`,
      },
    ];
  },
};

export default nextConfig;
