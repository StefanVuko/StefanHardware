export function generateBlogSchema(blog: any) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.heading,
    description: blog.summary,
    author: {
      "@type": "Person",
      name: "Stefan",
      url: "https://github.com/StefanVuko",
    },
    datePublished: blog.date,
    image: "/images/preview.jpg",
    keywords: blog.keywords.split(";"),
    publisher: {
      "@type": "Organization",
      name: "Stefan Hardware",
      logo: {
        "@type": "ImageObject",
        url: "/images/user.jpg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://stefanhardwarereloaded6.onrender.com/blogs/${blog.id}`,
    },
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Stefan Hardware",
    description:
      "Stay updated with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Expert coverage of NVIDIA, AMD, Intel, and more.",
    url: "https://stefanhardwarereloaded6.onrender.com",
    publisher: {
      "@type": "Organization",
      name: "Stefan Hardware",
      logo: {
        "@type": "ImageObject",
        url: "/images/user.jpg",
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      target:
        "https://stefanhardwarereloaded6.onrender.com/blogs?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };
}
