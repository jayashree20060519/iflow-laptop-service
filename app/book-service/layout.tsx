import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Laptop Repair Service in Chennai | iFlow Systems",
  description:
    "Book a laptop repair service with iFlow Systems in Chennai. Choose OMR Thoraipakkam or ECR Neelankarai for expert laptop servicing and repair.",
  alternates: {
    canonical: "https://iflowsystems.co.in/book-service",
  },
  openGraph: {
    title: "Book Laptop Repair Service in Chennai | iFlow Systems",
    description: "Book laptop repair service at iFlow Systems Chennai. Choose OMR Thoraipakkam or ECR Neelankarai.",
    url: "https://iflowsystems.co.in/book-service",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Book Laptop Repair Service in Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Book Laptop Repair Service in Chennai | iFlow Systems",
    description: "Book laptop repair service at iFlow Systems Chennai. Choose OMR Thoraipakkam or ECR Neelankarai.",
    images: ["/hero-bg.png"],
  },
};

export default function BookServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
