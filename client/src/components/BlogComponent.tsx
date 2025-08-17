"use client";

import { useState } from "react";
import {
  CiTrash,
  CiPen,
  CiBookmarkPlus,
  CiBookmarkRemove,
} from "react-icons/ci";
import Link from "next/link";
import Modal from "react-modal";
import EditBlog from "./EditBlog";
import Keyword from "./Keyword";
import { Blog } from "@/types";
import { useEffect } from "react";

interface BlogComponentProps {
  blog: Blog;
}

function BlogComponent({ blog }: BlogComponentProps) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      Modal.setAppElement('body');
    }
  }, []);

  function splitKeywords(keywords: string) {
    return keywords.split(";");
  }

  const deleteBlog = async (id?: number) => {
    if (!id) return;
    try {
      const response = await fetch(`/api/blogs/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error('Failed to delete blog');
      }
    } catch (error) {
      console.error('Error deleting blog:', error);
    }
  };

  const updateBlogPinStatus = async (id?: number) => {
    if (!id) return;
    try {
      const response = await fetch(`/api/blogs/${id}/pin`, {
        method: "PATCH",
      });
      if (!response.ok) {
        throw new Error('Failed to update pin status');
      }
    } catch (error) {
      console.error('Error updating pin status:', error);
    }
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="blog--container">
        <div className="blog--information--container">
          <div className="blog--header--container">
            <h2>{blog.heading}</h2>
            {splitKeywords(blog.keywords).map((keyword: any) => {
              return <Keyword key={keyword} text={keyword} />;
            })}
          </div>
          <div className="blog--info--container">
            <div className="blog--date--container">
              <p>Date: {blog.date}</p>
            </div>
            <div className="blog--type--container">
              <p>Type: {blog.type}</p>
            </div>
          </div>
        </div>
        <div className="blog--text--container">
          <p>{blog.text}</p>
          <CiPen onClick={handleOpenModal} className="blog--text--edit" />
          <Modal
            isOpen={isModalOpen}
            onRequestClose={handleCloseModal}
            contentLabel="Edit Blog Modal"
            style={{
              content: {
                backgroundColor: "var(--background--dark)",
                top: "50%",
                left: "50%",
                right: "auto",
                bottom: "auto",

                transform: "translate(-50%, -50%)",
              },
              overlay: {
                backgroundColor: "rgba(0, 0, 0, 0.8)",
              },
            }}
          >
            <EditBlog
              key={blog.id}
              heading={blog.heading}
              summary={blog.summary}
              text={blog.text}
              type={blog.type}
              id={blog.id}
              date={blog.date}
              keywords={blog.keywords}
              isPinned={blog.isPinned}
            ></EditBlog>
          </Modal>
          <button onClick={() => deleteBlog(blog.id)} className="icon-button">
            <CiTrash className="blog--text--delete" />
          </button>
          <button
            onClick={() => updateBlogPinStatus(blog.id)}
            className="icon-button"
          >
            {blog.isPinned ? (
              <CiBookmarkRemove className="blog--text--pin" />
            ) : (
              <CiBookmarkPlus className="blog--text--pin" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}

export default BlogComponent;
