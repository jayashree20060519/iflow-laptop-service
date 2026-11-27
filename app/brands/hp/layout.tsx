import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HP Laptop Service & Repair in Chennai | iFlow Systems",
  description:
    "Expert HP laptop repair in Chennai for Pavilion, Envy, Spectre, EliteBook and ProBook models. Visit iFlow Systems OMR or ECR service center.",
  alternates: {
    canonical: "https://iflowsystems.co.in/brands/hp",
  },
  openGraph: {
    title: "HP Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert HP Pavilion, Envy, Spectre, EliteBook and ProBook laptop repair at iFlow Systems Chennai.",
    url: "https://iflowsystems.co.in/brands/hp",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "HP Laptop Service & Repair in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HP Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert HP Pavilion, Envy, Spectre, EliteBook and ProBook laptop repair at iFlow Systems Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function HPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
