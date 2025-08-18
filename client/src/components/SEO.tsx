import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  url?: string;
}

function SEO({
  title = "Stefan Hardware - Latest Hardware News and Reviews",
  description = "Stay updated with the latest hardware news, in-depth reviews of GPUs, CPUs, and tech analysis. Expert coverage of NVIDIA, AMD, Intel, and more.",
  keywords = "Hardware, Computer Hardware, GPU, CPU, NVIDIA, AMD, Intel, Tech Reviews, Hardware News",
  ogImage = "/images/preview.jpg",
  url = "https://stefanhardwarereloaded6.onrender.com",
}: SEOProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />

      {/* Other Important Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="English" />
      <meta name="robots" content="index, follow" />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />
    </Head>
  );
}

export default SEO;
