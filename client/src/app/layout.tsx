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
  title: "Hardware News & Reviews | Stefan's Hardware Blog",
  description:
    "Hardware news, reviews, and analysis. Stay updated with the latest in hardware. Stefan's Hardware Blog covers everything about hardware, components, and technology trends.",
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
