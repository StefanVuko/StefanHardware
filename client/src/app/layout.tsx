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
  title: "Stefan Hardware - Latest Tech Reviews & News",
  description:
    "Stay up-to-date with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Featuring coverage of NVIDIA, AMD, Apple, and more from a tech enthusiast's perspective.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head></head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
