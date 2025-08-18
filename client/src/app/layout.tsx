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
  title: "Stefan Hardware Blog | Hardware News, Reviews & Tech Insights",
  description:
    "Stay updated with the latest hardware news, in-depth reviews, and tech insights. Stefan Hardware Blog covers CPUs, GPUs, and all things tech. Read more about the latest trends and tips in hardware technology.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "https://stefanhardwarereloaded.onrender.com/",
  },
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
          Stefan Hardware Blog | Hardware News, Reviews & Tech Insights
        </title>
        <meta
          name="description"
          content="Stay updated with the latest hardware news, in-depth reviews, and tech insights. Stefan Hardware Blog covers CPUs, GPUs, and all things tech. Read more about the latest trends and tips in hardware technology."
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link
          rel="canonical"
          href="https://stefanhardwarereloaded.onrender.com/"
        />
      </head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
