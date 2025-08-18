import { defaultBlogs } from "../data/defaultBlogs";
import { Blog } from "@/types";

let blogs: Blog[] = [...defaultBlogs];

export function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getAllBlogs(): Blog[] {
  return blogs;
}

export function getPinnedBlogs(): Blog[] {
  return blogs.filter((blog): blog is Blog => blog.isPinned === true);
}

export function getBlogById(id: string): Blog | undefined {
  return blogs.find((blog) => blog.id?.toString() === id);
}

export function createBlog(blogData: Omit<Blog, "id" | "isPinned">): Blog {
  const id = getRandomNumber(1, 10000);
  const newBlog: Blog = {
    ...blogData,
    id,
    isPinned: false,
  };
  blogs.push(newBlog);
  return newBlog;
}

export function updateBlog(updatedBlog: Blog): Blog | null {
  const index = blogs.findIndex(
    (blog) => blog.id?.toString() === updatedBlog.id?.toString()
  );
  if (index === -1) return null;

  blogs[index] = updatedBlog;
  return updatedBlog;
}

export function deleteBlog(id: string): boolean {
  const index = blogs.findIndex((blog) => blog.id?.toString() === id);
  if (index === -1) return false;

  blogs.splice(index, 1);
  return true;
}

export function updateBlogPinStatus(id: string): Blog | null {
  const blog = blogs.find((blog) => blog.id?.toString() === id);
  if (!blog) return null;

  blog.isPinned = !blog.isPinned;
  return blog;
}
