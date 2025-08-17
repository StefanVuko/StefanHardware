/** @type {import('next').NextConfig} */
export default {
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  async rewrites() {
    return [
      {
        source: "/getBlogs",
        destination: "/api/blogs",
      },
      {
        source: "/getPinnedBlogs",
        destination: "/api/blogs?pinned=true",
      },
      {
        source: "/getBlogById",
        destination: "/api/blogs",
      },
      {
        source: "/createNewBlog",
        destination: "/api/blogs",
      },
      {
        source: "/updateBlog",
        destination: "/api/blogs",
      },
      {
        source: "/deleteBlog",
        destination: "/api/blogs",
      },
    ];
  },
  env: {
    API_URL: "http://localhost:5000",
  },
};
