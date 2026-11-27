import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laptop Data Recovery in Chennai | iFlow Systems",
  description:
    "Get professional laptop and storage device data recovery assessment in Chennai. iFlow Systems helps with inaccessible files, HDD, SSD, external drives and USB storage issues.",
  alternates: {
    canonical: "https://iflowsystems.co.in/data-recovery",
  },
  openGraph: {
    title: "Laptop Data Recovery in Chennai | iFlow Systems",
    description: "Get professional laptop HDD, SSD, external drive and USB data recovery assessment at iFlow Systems Chennai.",
    url: "https://iflowsystems.co.in/data-recovery",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Laptop Data Recovery in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Laptop Data Recovery in Chennai | iFlow Systems",
    description: "Get professional laptop HDD, SSD, external drive and USB data recovery assessment at iFlow Systems Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function DataRecoveryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
