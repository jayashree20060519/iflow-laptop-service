import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Laptop Repair Services in Chennai | iFlow Systems",
  description:
    "Explore quick laptop repair services at iFlow Systems, Chennai, including screen, battery, keyboard and motherboard repairs. Visit our OMR or ECR service centers.",
  alternates: {
    canonical: "https://iflowsystems.co.in/quick%20services",
  },
  openGraph: {
    title: "Quick Laptop Repair Services in Chennai | iFlow Systems",
    description: "Explore quick laptop screen, battery, keyboard and motherboard repairs at iFlow Systems OMR and ECR Chennai.",
    url: "https://iflowsystems.co.in/quick%20services",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Quick Laptop Repair Services in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Quick Laptop Repair Services in Chennai | iFlow Systems",
    description: "Explore quick laptop screen, battery, keyboard and motherboard repairs at iFlow Systems OMR and ECR Chennai.",
    images: ["/hero-bg.png"],
  },
};

export default function QuickServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
