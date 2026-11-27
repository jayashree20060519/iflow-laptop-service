import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact iFlow Systems | Laptop Repair in Chennai",
  description:
    "Contact iFlow Systems for laptop repair and service enquiries in Chennai. Find our OMR Thoraipakkam and ECR Neelankarai branches and get in touch.",
  alternates: {
    canonical: "https://iflowsystems.co.in/contact",
  },
  openGraph: {
    title: "Contact iFlow Systems | Laptop Repair in Chennai",
    description: "Contact iFlow Systems for laptop repair enquiries in Chennai. Find our OMR Thoraipakkam and ECR Neelankarai branches.",
    url: "https://iflowsystems.co.in/contact",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Contact iFlow Systems | Laptop Repair in Chennai",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact iFlow Systems | Laptop Repair in Chennai",
    description: "Contact iFlow Systems for laptop repair enquiries in Chennai. Find our OMR Thoraipakkam and ECR Neelankarai branches.",
    images: ["/hero-bg.png"],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}
