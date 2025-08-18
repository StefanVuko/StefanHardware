// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  async rewrites() {
    return [
      { source: "/getBlogs", destination: "/api/blogs" },
      { source: "/getPinnedBlogs", destination: "/api/blogs?pinned=true" },
      { source: "/getBlogById", destination: "/api/blogs" },
      { source: "/createNewBlog", destination: "/api/blogs" },
      { source: "/updateBlog", destination: "/api/blogs" },
      { source: "/deleteBlog", destination: "/api/blogs" },
    ];
  },
  env: {
    API_URL: "http://localhost:5000",
  },
  poweredByHeader: false, // Remove X-Powered-By header for SEO/security
};

export default nextConfig;
