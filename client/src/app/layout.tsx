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
  title: "Stefan Hardware | Hardware News, Reviews & Tech Blog",
  description: "Stay updated with the latest hardware news, in-depth reviews, and expert analysis. Your go-to source for all things tech and hardware.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
