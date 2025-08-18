import { useEffect, useState } from "react";
import Author from "./Author";
import BlogPreview from "./BlogPreview";
import EmptySpace from "./EmptySpace";
import { defaultBlogs } from "@/data/defaultBlogs";

function HomeContent() {
  return (
    <>
      <div className="home--image--container">
        <img src="/images/home.jpg" alt="Computer hardware components on a desk" />
        <div className="home--image--text">
          <div className="home--image--heading">
            <h1>Stefan's Hardware Blog</h1>
          </div>
          <div className="home--image--p">
            <h2>Your Source for the Latest Hardware News & Reviews</h2>
            <p>
              Welcome to Stefan's Hardware Blog! Here, you’ll find the latest <a href="/blogs" style={{ color: '#0070f3', textDecoration: 'underline' }}>hardware news</a>, in-depth reviews, and expert tech insights covering everything from CPUs and GPUs to the newest trends in computer technology. Whether you’re a PC enthusiast, gamer, or simply curious about the world of hardware, our blog is designed to keep you informed and inspired.
            </p>
            <p>
              Our mission is to provide honest reviews, practical guides, and up-to-date news for everyone interested in computer hardware. We break down complex topics, compare the latest products, and offer tips to help you make the best choices for your next build or upgrade. Don’t miss our <a href="/blogs/1" style={{ color: '#0070f3', textDecoration: 'underline' }}>feature on NVIDIA’s new GPUs</a> or our deep dive into <a href="/blogs/2" style={{ color: '#0070f3', textDecoration: 'underline' }}>AMD Ryzen processors</a>.
            </p>
            <p>
              Want to know more about the person behind the blog? Visit the <a href="/about" style={{ color: '#0070f3', textDecoration: 'underline' }}>About Me</a> page to learn about my passion for technology and why I started this blog. Thank you for joining our community—explore our pinned blogs below or browse the latest articles for detailed guides and honest opinions. Your journey into the world of hardware starts here!
            </p>
          </div>
        </div>
      </div>
      <EmptySpace></EmptySpace>
      <div className="home--social--container" style={{ textAlign: 'center', margin: '2rem 0' }}>
        <h2>Share this blog</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <a href="https://twitter.com/intent/tweet?url=https://stefanhardwarereloaded.onrender.com/&text=Check%20out%20this%20awesome%20hardware%20blog!" target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter">
            <img src="/assets/react.svg" alt="Share on Twitter" style={{ width: 32, height: 32 }} />
          </a>
          <a href="https://www.facebook.com/sharer/sharer.php?u=https://stefanhardwarereloaded.onrender.com/" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
            <img src="/assets/react.svg" alt="Share on Facebook" style={{ width: 32, height: 32 }} />
          </a>
          <a href="https://www.linkedin.com/shareArticle?mini=true&url=https://stefanhardwarereloaded.onrender.com/&title=Stefan%20Hardware%20Blog" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
            <img src="/assets/react.svg" alt="Share on LinkedIn" style={{ width: 32, height: 32 }} />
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
    </>
  );
}

export default HomeContent;
