import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";

import dynamic from "next/dynamic";
import { defaultBlogs } from "@/data/defaultBlogs";

const SocialShare = dynamic(() => import("./SocialShare"), { ssr: false });

function HomeContent() {
  return (
    <>
      <div className="home--image--container">
        <img
          src="/images/home.jpg"
          alt="Modern computer hardware setup with RGB lighting"
        />
        <div className="home--image--text">
          <div className="home--image--heading">
            <h1>Stefan's Hardware Blog</h1>
          </div>
          <div className="home--image--p">
            <p>
              Your trusted source for the latest hardware news, reviews, and
              tech insights. Dive into in-depth analysis of GPUs, CPUs, and the
              latest trends in computer technology. Whether you're a gamer,
              professional, or enthusiast, you'll find expert reviews,
              benchmarks, and buying guides to help you make informed decisions.
            </p>
            <p>
              Explore our <a href="/blogs">blog section</a> for the newest
              articles, or learn more <a href="/about">about the author</a>.
              Stay connected and never miss an update by bookmarking our
              homepage or sharing your favorite articles with friends.
            </p>
            <p>
              We cover the latest releases from NVIDIA, AMD, Intel, and more.
              Our mission is to provide unbiased, up-to-date information and
              practical advice for all things hardware. Have questions or
              suggestions? <a href="/contact">Contact us</a> or join the
              discussion in the comments!
            </p>
          </div>
        </div>
      </div>
      <EmptySpace />
      {/* Social Sharing */}
      <div
        style={{ display: "flex", justifyContent: "center", margin: "1rem 0" }}
      >
        <SocialShare />
      </div>
      <EmptySpace />
      <div className="home--author--container">
        <Author />
      </div>
      <EmptySpace />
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
              />
            );
          })}
        </div>
      </div>
      <EmptySpace />
    </>
  );
}

export default HomeContent;
