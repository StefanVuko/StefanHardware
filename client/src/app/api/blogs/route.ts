import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultBlogs } from "@/data/defaultBlogs";
import { Blog } from "@/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get("id");

  if (id) {
    const blog = defaultBlogs.find((blog) => blog.id?.toString() === id);
    if (!blog) {
      return new NextResponse("Blog not found", { status: 404 });
    }
    return NextResponse.json(blog);
  }

  return NextResponse.json(defaultBlogs);
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { heading, text, summary, date, type, keywords } = data as Blog;

    const id = Math.floor(Math.random() * 10000) + 1;
    const newBlog: Blog = {
      id,
      heading,
      text,
      summary,
      date,
      type,
      keywords,
      isPinned: false,
    };

    // In a real application, we would persist this data
    // For now, we'll just return the new blog
    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error("Error creating blog:", error);
    return new NextResponse("Error creating blog", { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json();
    const { id, heading, text, summary, date, type, keywords, isPinned } =
      data as Blog;

    const blogIndex = defaultBlogs.findIndex(
      (blog) => blog.id?.toString() === id?.toString()
    );
    if (blogIndex === -1) {
      return new NextResponse("Blog not found", { status: 404 });
    }

    const updatedBlog: Blog = {
      id,
      heading,
      text,
      summary,
      date,
      type,
      keywords,
      isPinned: isPinned ?? defaultBlogs[blogIndex].isPinned,
    };

    // In a real application, we would persist this data
    // For now, we'll just return the updated blog
    return NextResponse.json(updatedBlog);
  } catch (error) {
    console.error("Error updating blog:", error);
    return new NextResponse("Error updating blog", { status: 500 });
  }
}
