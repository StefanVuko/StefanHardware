import { notFound } from "next/navigation";
import { Metadata } from "next";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import BlogComponent from "../../../components/BlogComponent";

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = await getBlog(id);

  if (!blog) {
    return {
      title: 'Blog Not Found - Stefan Hardware',
      description: 'The requested blog post could not be found.',
    };
  }

  return {
    title: `${blog.heading} - Stefan Hardware`,
    description: blog.summary,
    openGraph: {
      title: `${blog.heading} - Stefan Hardware`,
      description: blog.summary,
      type: 'article',
    },
  };
}

type Props = {
  params: Promise<{ id: string }>,
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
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

export default async function BlogPage({ params, searchParams }: Props) {
  const { id } = await params;
  const search = searchParams ? await searchParams : {};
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
