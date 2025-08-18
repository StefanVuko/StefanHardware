import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import { defaultBlogs } from "@/data/defaultBlogs";

function HomeContent() {
  return (
    <>
      <div className="home--image--container">
        <img
          src="/images/home.jpg"
          alt="Latest computer hardware components and tech gadgets"
        />
        <div className="home--image--text">
          <div className="home--image--heading">
            <h1>Stefan's Hardware Blog</h1>
          </div>
          <div className="home--image--p">
            <h2>Latest Hardware Reviews and Tech News</h2>
          </div>
        </div>
      </div>
      <EmptySpace></EmptySpace>
      <div className="home--author--container">
        <Author></Author>
      </div>
      <EmptySpace></EmptySpace>
      <div className="home--blog--container">
        <div className="home--blog--heading">
          <h2>Featured Articles</h2>
        </div>
        <div className="home--blog--preview">
          {defaultBlogs.map((blog: any) => {
            return (
              <BlogPreview
                key={blog.id}
                heading={blog.heading}
                summary={blog.summary}
                id={blog.id}
                keywords={blog.keywords}
              ></BlogPreview>
            );
          })}
        </div>
      </div>
      <EmptySpace></EmptySpace>
    </>
  );
}

export default HomeContent;
