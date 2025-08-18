import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import SocialShare from "./SocialShare";
import { defaultBlogs } from "@/data/defaultBlogs";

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
              tech insights
            </p>
          </div>
          <div className="home--image--desc">
            <p>
              Discover the latest in computer hardware technology, from
              cutting-edge GPUs to next-generation CPUs. Get expert insights,
              performance benchmarks, and detailed comparisons to make informed
              tech decisions.
            </p>
          </div>
          <div className="social-share-wrapper">
            <SocialShare
              url="https://stefanhardwarereloaded6.onrender.com"
              title="Stefan's Hardware Blog - Expert Hardware Reviews and Analysis"
            />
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
