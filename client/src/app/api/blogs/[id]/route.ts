import { Blog } from '@/types';
import { defaultBlogs } from "@/data/defaultBlogs";
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const blogId = parseInt(id);
    
    if (isNaN(blogId)) {
      return new NextResponse(null, { status: 400 });
    }

    const blog = defaultBlogs.find((blog) => blog.id === blogId);

    if (!blog) {
      return new NextResponse(null, { status: 404 });
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Error in GET /api/blogs/[id]:", error);
    return new NextResponse(null, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const blogId = parseInt(id);
    
    if (isNaN(blogId)) {
      return new NextResponse(null, { status: 400 });
    }

    // In a real application, we would delete from the database
    // For now, we'll just return success
    return new NextResponse(null, { status: 200 });
  } catch (error) {
    console.error("Error in DELETE /api/blogs/[id]:", error);
    return new NextResponse(null, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const blogId = parseInt(id);
    
    if (isNaN(blogId)) {
      return new NextResponse(null, { status: 400 });
    }

    const blog = defaultBlogs.find((blog) => blog.id === blogId);
    if (!blog) {
      return new NextResponse(null, { status: 404 });
    }

    // In a real application, we would update the isPinned status
    // For now, we'll just return success
    return new NextResponse(null, { status: 200 });
  } catch (error) {
    console.error("Error in PATCH /api/blogs/[id]:", error);
    return new NextResponse(null, { status: 500 });
  }
}
