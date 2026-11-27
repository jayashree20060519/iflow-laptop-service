import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Laptop Repair Services in Chennai | iFlow Systems",
  description:
    "Explore laptop repair and servicing at iFlow Systems, Chennai. Get help with laptop screens, keyboards, batteries, hardware issues and more at our OMR and ECR centers.",
  alternates: {
    canonical: "https://iflowsystems.co.in/services",
  },
  openGraph: {
    title: "Laptop Repair Services in Chennai | iFlow Systems",
    description: "Explore laptop screen, keyboard, battery, motherboard and other repair services at iFlow Systems OMR and ECR, Chennai.",
    url: "https://iflowsystems.co.in/services",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Laptop Repair Services in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Laptop Repair Services in Chennai | iFlow Systems",
    description: "Explore laptop screen, keyboard, battery, motherboard and other repair services at iFlow Systems OMR and ECR, Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Services />
      <Footer />
    </main>
  );
}
