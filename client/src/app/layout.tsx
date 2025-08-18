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
  title: "Stefan Hardware - Latest Hardware News and Reviews",
  description:
    "Stay updated with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Expert coverage of NVIDIA, AMD, Intel, and more.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

import Head from "next/head";
import { useEffect } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Remove X-Powered-By header (for custom server, but also set in next.config.js)
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.document && window.document.head) {
        const meta = document.createElement("meta");
        meta.name = "generator";
        meta.content = "Stefan Hardware Blog";
        document.head.appendChild(meta);
      }
    }
  }, []);

  return (
    <html lang="en">
      <Head>
        <link
          rel="canonical"
          href="https://stefanhardwarereloaded6.onrender.com/"
        />
      </Head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
