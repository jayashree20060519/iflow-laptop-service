import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Brands from "@/components/Brands";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Laptop Brands We Service in Chennai | iFlow Systems",
  description:
    "Explore laptop brands supported by iFlow Systems, including Dell, HP, Lenovo, Acer and ASUS. Get expert laptop repair in OMR and ECR, Chennai.",
  alternates: {
    canonical: "https://iflowsystems.co.in/brands",
  },
  openGraph: {
    title: "Laptop Brands We Service in Chennai | iFlow Systems",
    description: "Explore Dell, HP, Lenovo, Acer and ASUS laptop repair services at iFlow Systems OMR and ECR, Chennai.",
    url: "https://iflowsystems.co.in/brands",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Laptop Brands We Service in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Laptop Brands We Service in Chennai | iFlow Systems",
    description: "Explore Dell, HP, Lenovo, Acer and ASUS laptop repair services at iFlow Systems OMR and ECR, Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function BrandsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Brands />
      <Footer />
    </main>
  );
}
