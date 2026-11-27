import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lenovo Laptop Service & Repair in Chennai | iFlow Systems",
  description:
    "Expert Lenovo laptop repair in Chennai for IdeaPad, ThinkPad, Yoga and ThinkBook models. Visit iFlow Systems OMR or ECR service center.",
  alternates: {
    canonical: "https://iflowsystems.co.in/brands/lenovo",
  },
  openGraph: {
    title: "Lenovo Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert Lenovo IdeaPad, ThinkPad, Yoga and ThinkBook laptop repair at iFlow Systems OMR and ECR Chennai.",
    url: "https://iflowsystems.co.in/brands/lenovo",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Lenovo Laptop Service & Repair in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Lenovo Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert Lenovo IdeaPad, ThinkPad, Yoga and ThinkBook laptop repair at iFlow Systems OMR and ECR Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function LenovoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
