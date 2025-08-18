import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import { defaultBlogs } from "@/data/defaultBlogs";

function HomeContent() {
  return (
    <>
      <section className="home--intro">
        <div className="home--image--container">
          <img src="/images/home.jpg" alt="Description of home image" />
          <div className="home--image--text">
            <h1>Stefan's Hardware Blog</h1>
            <h2>Latest Hardware News, Reviews & Insights</h2>
            <p>
              Welcome to Stefan's Hardware Blog! Here you'll find the latest
              news, in-depth reviews, and expert insights on CPUs, GPUs, and all
              things hardware. Whether you're a tech enthusiast, gamer, or
              professional, our articles help you stay ahead in the fast-moving
              world of computer hardware. Dive into our featured blogs, explore
              detailed guides, and join a community passionate about performance
              and innovation.
            </p>
          </div>
        </div>
      </section>
      <EmptySpace />
      <section className="home--author--container">
        <Author />
      </section>
      <EmptySpace />
      <section className="home--blog--container">
        <h2>Pinned Blogs</h2>
        <div className="home--blog--preview">
          {defaultBlogs.map((blog: any) => {
            return (
              <BlogPreview
                key={blog.id}
                heading={blog.heading}
                summary={blog.summary}
                id={blog.id}
                keywords={blog.keywords}
              />
            );
          })}
        </div>
      </section>
      <EmptySpace />
    </>
  );
}

export default HomeContent;
