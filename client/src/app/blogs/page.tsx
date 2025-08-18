import { Metadata } from 'next';
import Navbar from '../../components/Navbar'
import BlogsContent from '../../components/BlogsContent'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: 'Hardware Blog Posts - Stefan Hardware',
  description: 'Browse our collection of in-depth hardware reviews, tech news, and analysis of the latest computer components and peripherals.',
  openGraph: {
    title: 'Hardware Blog Posts - Stefan Hardware',
    description: 'Browse our collection of in-depth hardware reviews, tech news, and analysis of the latest computer components and peripherals.',
    type: 'website',
  },
}

export default function BlogsPage() {
  return (
    <main>
      <Navbar />
      <BlogsContent />
      <Footer />
    </main>
  )
}
