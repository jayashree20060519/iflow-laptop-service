import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Your Laptop Repair Booking | iFlow Systems",
  description:
    "Check your laptop repair booking status with iFlow Systems Chennai using your booking reference and registered phone number.",
  alternates: {
    canonical: null,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function TrackBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
