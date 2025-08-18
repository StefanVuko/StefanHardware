"use client";

import Link from "next/link";
import Keyword from "./Keyword";

interface BlogPreviewProps {
  id: string;
  heading: string;
  summary: string;
  keywords: string;
}

function BlogPreview({ id, heading, summary, keywords }: BlogPreviewProps) {
  function splitKeywords(keywords: string) {
    return keywords.split(";");
  }

  return (
    <>
      <article className="blog--preview--container">
        <div className="blog--preview--heading">
          <Link href={`/blogs/${id}`}>
            <h2>{heading}</h2>
          </Link>
        </div>
        <div className="blog--preview--text">
          <p>{summary}</p>
          <div className="blog--preview--keyword" aria-label="Blog keywords">
            {splitKeywords(keywords).map((keyword: string) => {
              return <Keyword key={keyword} text={keyword} />;
            })}
          </div>
        </div>
      </article>
    </>
  );
}

export default BlogPreview;
