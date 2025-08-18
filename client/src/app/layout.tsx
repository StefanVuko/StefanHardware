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
  title: "Stefan Hardware - Your Go-To Source for Hardware Reviews and Tech Insights",
  description:
    "Explore in-depth hardware reviews, tech insights, and the latest trends in technology on Stefan Hardware.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Stefan Hardware</title>
        <meta name="description" content="Hardware reviews and tech blog" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <h1>Welcome to Stefan Hardware</h1>
      </head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
