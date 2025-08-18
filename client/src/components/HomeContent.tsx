import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import { defaultBlogs } from "@/data/defaultBlogs";

function HomeContent() {
  return (
    <>
      <h1>Hardware News, Reviews & Analysis</h1>
      <p>
        Welcome to Stefan's Hardware Blog – your premier source for the latest
        hardware news, in-depth reviews, and technology trends. Our expert team
        delivers comprehensive coverage of PC components, peripherals, and
        emerging technologies.
      </p>
      <p>
        From detailed CPU and GPU analysis to motherboard reviews and storage
        solutions, we help you stay ahead in the rapidly evolving hardware
        landscape. Whether you're a tech enthusiast, professional, or casual
        user, our in-depth articles provide valuable insights for making
        informed hardware decisions.
      </p>
      <p>
        Discover the latest innovations in computer hardware, performance
        benchmarks, and expert recommendations. Join our community of hardware
        enthusiasts and stay updated with cutting-edge technology developments.
      </p>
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
            <p>Expert Hardware Reviews & Technology Analysis</p>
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
