import Navbar from "../../components/Navbar";
import BlogsContent from "../../components/BlogsContent";
import Footer from "../../components/Footer";

export default function BlogsPage() {
  return (
    <main>
      <Navbar />
      <header>
        <h1>Hardware Blog Articles</h1>
        <h2>Latest Hardware News, Reviews & Guides</h2>
        <p>
          Explore our collection of hardware-related blog posts, featuring
          in-depth reviews, tech news, and expert advice. Stay up to date with
          the latest trends in the hardware world.
        </p>
        <img
          src="/images/hardware-preview.jpg"
          alt="Hardware blog news and reviews - Stefan Hardware"
          width="600"
          height="300"
        />
      </header>
      <BlogsContent />
      <Footer />
    </main>
  );
}
