import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dell Laptop Service & Repair in Chennai | iFlow Systems",
  description:
    "Expert Dell laptop repair in Chennai for Inspiron, XPS, Latitude, Vostro and Precision models. Visit iFlow Systems OMR or ECR service center.",
  alternates: {
    canonical: "https://iflowsystems.co.in/brands/dell",
  },
  openGraph: {
    title: "Dell Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert Dell Inspiron, XPS, Latitude, Vostro and Precision laptop repair at iFlow Systems Chennai.",
    url: "https://iflowsystems.co.in/brands/dell",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Dell Laptop Service & Repair in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Dell Laptop Service & Repair in Chennai | iFlow Systems",
    description: "Expert Dell Inspiron, XPS, Latitude, Vostro and Precision laptop repair at iFlow Systems Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function DellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
