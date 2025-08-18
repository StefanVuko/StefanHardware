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
          alt="Computer hardware components on a desk"
        />
        <div className="home--image--text">
          <div className="home--image--heading">
            <h1>Stefan's Hardware Blog</h1>
          </div>
          <div className="home--image--p">
            <h2>Your Source for the Latest Hardware News & Reviews</h2>
            <p>
              Welcome to Stefan's Hardware Blog! Stay up to date with the latest
              news, in-depth reviews, and expert insights on CPUs, GPUs, and all
              things tech. Whether you're a PC enthusiast, gamer, or just
              curious about the newest hardware trends, you'll find valuable
              information and tips here. Explore our pinned blogs below or
              browse the latest articles for detailed guides and honest
              opinions.
            </p>
          </div>
        </div>
      </div>
      <EmptySpace></EmptySpace>
      <div
        className="home--social--container"
        style={{ textAlign: "center", margin: "2rem 0" }}
      >
        <h2>Share this blog</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
          <a
            href="https://twitter.com/intent/tweet?url=https://stefanhardwarereloaded.onrender.com/&text=Check%20out%20this%20awesome%20hardware%20blog!"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Twitter"
          >
            <img
              src="/assets/react.svg"
              alt="Share on Twitter"
              style={{ width: 32, height: 32 }}
            />
          </a>
          <a
            href="https://www.facebook.com/sharer/sharer.php?u=https://stefanhardwarereloaded.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
          >
            <img
              src="/assets/react.svg"
              alt="Share on Facebook"
              style={{ width: 32, height: 32 }}
            />
          </a>
          <a
            href="https://www.linkedin.com/shareArticle?mini=true&url=https://stefanhardwarereloaded.onrender.com/&title=Stefan%20Hardware%20Blog"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
          >
            <img
              src="/assets/react.svg"
              alt="Share on LinkedIn"
              style={{ width: 32, height: 32 }}
            />
          </a>
        </div>
      </div>
      <div className="home--author--container">
        <Author></Author>
      </div>
      <EmptySpace></EmptySpace>
      <div className="home--blog--container">
        <div className="home--blog--heading">
          <h2>Pinned Blogs</h2>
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
      <div className="home--latest--news">
        <div className="home--latest--news--heading">
          <h2>Latest Hardware News</h2>
        </div>
        <div className="home--latest--news--preview">
          {defaultBlogs.slice(0, 3).map((blog: any) => {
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
    </>
  );
}

export default HomeContent;
