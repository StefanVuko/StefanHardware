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
    "Stay updated with the latest hardware news, in-depth reviews, and tech insights. Stefan's Hardware Blog covers everything from CPUs and GPUs to PC builds and industry trends.",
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
