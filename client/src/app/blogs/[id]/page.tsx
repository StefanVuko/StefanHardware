import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import BlogComponent from "../../../components/BlogComponent";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getBlog(id: string) {
  const res = await fetch(`/api/blogs/${id}`, {
    cache: "no-store", // Disable caching for now
  });

  if (!res.ok) {
    if (res.status === 404) return undefined;
    throw new Error("Failed to fetch blog");
  }

  return res.json();
}

export default async function BlogPage({ params }: PageProps) {
  const { id } = await params;
  const blog = await getBlog(id);

  if (!blog) {
    notFound();
  }

  return (
    <main>
      <Navbar />
      <header>
        <h1>{blog.heading} | Hardware Blog</h1>
        <h2>Hardware News, Reviews & Analysis</h2>
        <p>
          Read our latest hardware blog post: {blog.heading}. Stay informed with
          expert reviews, news, and guides from Stefan Hardware.
        </p>
        <img
          src="/images/hardware-preview.jpg"
          alt={`Hardware blog post: ${blog.heading} - Stefan Hardware`}
          width="600"
          height="300"
        />
      </header>
      <BlogComponent blog={blog} />
      <Footer />
    </main>
  );
}
