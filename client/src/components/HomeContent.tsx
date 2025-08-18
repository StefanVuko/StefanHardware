import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import { defaultBlogs } from "@/data/defaultBlogs";

function HomeContent() {
  return (
    <>
      <section className="home--intro--section" style={{margin: '2rem 0', padding: '1rem', background: '#f8f8f8', borderRadius: '8px'}}>
        <h2>Welcome to Stefan Hardware</h2>
        <p>
          Stefan Hardware is your go-to blog for the latest hardware news, in-depth reviews, and expert analysis of computer components, tech innovations, and industry trends. Whether you're a tech enthusiast, a professional, or just starting to explore the world of hardware, our blog provides valuable insights, tips, and updates to keep you informed. Dive into our articles to discover hardware buying guides, performance benchmarks, troubleshooting advice, and much more. Stay ahead in the fast-evolving world of technology with Stefan Hardware!
        </p>
      </section>
      <div className="home--image--container">
        <img
          src="/images/hardware-home.jpg"
          alt="Stefan Hardware Blog - Latest hardware news and reviews"
          title="Welcome to Stefan Hardware"
        />
        <div className="home--image--text">
          <div className="home--image--heading">
            <h1>Stefan's Hardware Blog</h1>
          </div>
          <div className="home--image--p">
            <p>Your trusted source for hardware news, reviews, and insights</p>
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
