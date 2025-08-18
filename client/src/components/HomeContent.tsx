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
          alt="Latest hardware reviews and tech updates - Stefan Hardware blog homepage"
          title="Stefan Hardware Blog - Your source for hardware reviews"
        />
        <div className="home--image--text">
          <div className="home--image--heading">
            <p>Welcome to Stefan's Hardware Blog</p>
          </div>
          <div className="home--image--p">
            <p>
              Your ultimate destination for comprehensive hardware reviews,
              expert analysis, and the latest tech insights. Stay informed about
              cutting-edge computer components, performance benchmarks, and
              industry trends.
            </p>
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
          <p>Pinned Blogs</p>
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
