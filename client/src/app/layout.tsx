import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/globals.css";
import "./styles/utilities.css";
import "./styles/author.css";
import "./styles/blogs.css";
import "./styles/homecontent.css";
import "./styles/index.css";
import "./styles/icons.css";
import "./styles/social-share.css";
import "./styles/home-content-additions.css";
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stefanhardwarereloaded6.onrender.com"),
  title: "Stefan Hardware - Latest Hardware News and Reviews",
  description:
    "Stay updated with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Expert coverage of NVIDIA, AMD, Intel, and more.",
  keywords: [
    "Hardware",
    "Computer Hardware",
    "GPU",
    "CPU",
    "NVIDIA",
    "AMD",
    "Intel",
    "Tech Reviews",
    "Hardware News",
  ],
  openGraph: {
    title: "Stefan Hardware - Latest Hardware News and Reviews",
    description:
      "Stay updated with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Expert coverage of NVIDIA, AMD, Intel, and more.",
    url: "https://stefanhardwarereloaded6.onrender.com",
    siteName: "Stefan Hardware",
    images: [
      {
        url: "/images/preview.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stefan Hardware - Latest Hardware News and Reviews",
    description:
      "Stay updated with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Expert coverage of NVIDIA, AMD, Intel, and more.",
    images: ["/images/preview.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://stefanhardwarereloaded6.onrender.com",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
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
