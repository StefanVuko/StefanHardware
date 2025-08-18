import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/globals.css";
import "./styles/utilities.css";
import "./styles/author.css";
import "./styles/blogs.css";
import "./styles/homecontent.css";
import "./styles/index.css";
import "./styles/icons.css";
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Stefan Hardware | Hardware Reviews, News & Tech Blog - Your Source for the Latest in Hardware",
  description:
    "Stay updated with Stefan Hardware: in-depth hardware reviews, the latest tech news, buying guides, and expert analysis. Your trusted source for everything hardware-related.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>
          Stefan Hardware | Hardware Reviews, News & Tech Blog - Your Source for
          the Latest in Hardware
        </title>
        <meta
          name="description"
          content="Stay updated with Stefan Hardware: in-depth hardware reviews, the latest tech news, buying guides, and expert analysis. Your trusted source for everything hardware-related."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">
          <header>
            <h1>Welcome to Stefan Hardware</h1>
            <h2>Your #1 Source for Hardware News, Reviews & Guides</h2>
          </header>
          <main>
            {/* SEO improvement: Add keyword-rich image */}
            <img
              src="/images/hardware-preview.jpg"
              alt="Latest hardware reviews and news - Stefan Hardware"
              width="600"
              height="300"
            />
            {/* SEO improvement: Add more homepage content here to increase word count and keyword density */}
            <section>
              <p>
                Discover the latest in hardware technology, in-depth reviews,
                and expert buying guides. Stefan Hardware covers everything from
                CPUs, GPUs, and motherboards to the newest gadgets and tech
                trends. Stay informed and make smarter hardware choices with our
                comprehensive articles and up-to-date news.
              </p>
            </section>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
