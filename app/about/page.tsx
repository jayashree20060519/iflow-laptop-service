import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About iFlow Systems | Laptop Service Center in Chennai",
  description:
    "Learn about iFlow Systems, a laptop service center serving Chennai since 2011. Discover our laptop repair expertise and OMR Thoraipakkam and ECR Neelankarai locations.",
  alternates: {
    canonical: "https://iflowsystems.co.in/about",
  },
  openGraph: {
    title: "About iFlow Systems | Laptop Service Center in Chennai",
    description: "Learn about iFlow Systems, serving Chennai since 2011. Discover our laptop repair expertise and OMR Thoraipakkam and ECR Neelankarai locations.",
    url: "https://iflowsystems.co.in/about",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "About iFlow Systems | Laptop Service Center in Chennai",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About iFlow Systems | Laptop Service Center in Chennai",
    description: "Learn about iFlow Systems, serving Chennai since 2011. Discover our laptop repair expertise and OMR Thoraipakkam and ECR Neelankarai locations.",
    images: ["/hero-bg.png"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <About />
      <Footer />
    </main>
  );
}
