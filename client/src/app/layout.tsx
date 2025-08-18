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
  description: "Stay up to date with the latest hardware news, in-depth reviews, and tech analysis. Your trusted source for hardware-related content and expert insights.",
  keywords: "hardware, tech news, hardware reviews, technology, computer hardware, tech blog",
  openGraph: {
    title: "Stefan Hardware - Latest Hardware News and Reviews",
    description: "Stay up to date with the latest hardware news, in-depth reviews, and tech analysis.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1"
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
