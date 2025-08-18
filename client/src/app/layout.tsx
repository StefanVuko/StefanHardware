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
  title: "Stefan Hardware - Expert Reviews & Latest Tech Updates",
  description:
    "Your trusted source for in-depth hardware reviews, tech news, and expert analysis. Stay updated with the latest computer hardware, components, and technology trends.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Stefan Hardware - Expert Reviews & Latest Tech Updates</title>
        <meta
          name="description"
          content="Your trusted source for in-depth hardware reviews, tech news, and expert analysis. Stay updated with the latest computer hardware, components, and technology trends."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="keywords"
          content="hardware reviews, tech blog, computer hardware, tech news, hardware analysis"
        />
        <h1>Welcome to Stefan Hardware</h1>
      </head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
