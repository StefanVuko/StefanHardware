import { notFound } from "next/navigation";
import { Metadata } from "next";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import BlogComponent from "../../../components/BlogComponent";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const blog = await getBlog(id);

  if (!blog) {
    return {
      title: "Blog Not Found - Stefan Hardware",
      description: "The requested blog post could not be found.",
    };
  }

  return {
    title: `${blog.heading} - Stefan Hardware`,
    description: blog.summary,
    keywords: blog.keywords.replace(";", ", "),
  };
}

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
      <BlogComponent blog={blog} />
      <Footer />
    </main>
  );
}
