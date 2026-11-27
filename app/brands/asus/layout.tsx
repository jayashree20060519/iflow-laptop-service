import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ASUS Laptop Service & Repair in Chennai | iFlow Systems",
  description:
    "Expert ASUS laptop repair in Chennai for VivoBook, ZenBook, ExpertBook and ProArt models. Contact iFlow Systems OMR and ECR service centers.",
  alternates: {
    canonical: "https://iflowsystems.co.in/brands/asus",
  },
  openGraph: {
    title: "ASUS Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert ASUS VivoBook, ZenBook, ExpertBook and ProArt laptop repair at iFlow Systems OMR and ECR Chennai.",
    url: "https://iflowsystems.co.in/brands/asus",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "ASUS Laptop Service & Repair in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ASUS Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert ASUS VivoBook, ZenBook, ExpertBook and ProArt laptop repair at iFlow Systems OMR and ECR Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function AsusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
