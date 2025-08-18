import { Metadata } from "next";
import Navbar from "../../components/Navbar";
import BlogsContent from "../../components/BlogsContent";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Hardware Blog Posts - Stefan Hardware",
  description:
    "Explore our collection of in-depth hardware reviews, news, and analysis. Stay informed about the latest developments in computer hardware and technology.",
  keywords:
    "hardware blog, tech blog, hardware reviews, tech news, computer hardware",
};

export default function BlogsPage() {
  return (
    <main>
      <Navbar />
      <BlogsContent />
      <Footer />
    </main>
  );
}
