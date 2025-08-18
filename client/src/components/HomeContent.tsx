import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import { defaultBlogs } from "@/data/defaultBlogs";

function HomeContent() {
  return (
    <>
      <h1>Hardware News, Reviews & Analysis</h1>
      <h2>Welcome to Stefan's Hardware Blog</h2>
      <p>
        Your source for the latest hardware news, in-depth reviews, and
        technology trends. Stay informed about everything related to hardware,
        components, and more. We provide expert analysis, buying guides, and
        hands-on reviews to help you make informed decisions about your next
        hardware purchase.
      </p>
      <section>
        <h2>Why Follow Our Hardware Blog?</h2>
        <ul>
          <li>Comprehensive hardware news and updates</li>
          <li>Detailed reviews of the latest components</li>
          <li>Expert tips and buying guides</li>
          <li>Technology trends and analysis</li>
        </ul>
      </section>
      <section>
        <h3>Featured Hardware Topics</h3>
        <ul>
          <li>CPUs, GPUs, and motherboards</li>
          <li>PC builds and upgrades</li>
          <li>Storage solutions and peripherals</li>
          <li>Emerging tech and industry news</li>
        </ul>
      </section>
      <div className="home--image--container">
        <img
          src="/images/hardware-home.jpg"
          alt="hardware news and reviews homepage image"
        />
        <div className="home--image--text">
          <div className="home--image--heading">
            <p>Stefan's Hardware Blog</p>
          </div>
          <div className="home--image--p">
            <p>My project for WFP-2 to measure SEO results</p>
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
