'use client';

import Navbar from '../components/Navbar';
import HomeContent from '../components/HomeContent';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <main className="app">
      <Navbar />
      <HomeContent />
      <Footer />
      <h2>Latest Hardware Reviews</h2>
      <p>Stay updated with our latest reviews and insights on hardware products.</p>
      <h3>Featured Articles</h3>
      <p>Check out our featured articles for in-depth analysis and recommendations.</p>
    </main>
  );
}
