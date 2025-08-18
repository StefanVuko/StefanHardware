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



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="canonical"
          href="https://stefanhardwarereloaded6.onrender.com/"
        />
      </head>
      <body className={`${inter.className} app-container`}>
        <div className="site-wrapper">{children}</div>
      </body>
    </html>
  );
}
