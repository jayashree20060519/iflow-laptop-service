import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acer Laptop Service & Repair in Chennai | iFlow Systems",
  description:
    "Expert Acer laptop repair in Chennai for Aspire, Swift, Nitro, Predator and TravelMate models. Contact iFlow Systems OMR and ECR service centers.",
  alternates: {
    canonical: "https://iflowsystems.co.in/brands/acer",
  },
  openGraph: {
    title: "Acer Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert Acer Aspire, Swift, Nitro, Predator and TravelMate laptop repair at iFlow Systems OMR and ECR Chennai.",
    url: "https://iflowsystems.co.in/brands/acer",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Acer Laptop Service & Repair in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Acer Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert Acer Aspire, Swift, Nitro, Predator and TravelMate laptop repair at iFlow Systems OMR and ECR Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function AcerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
