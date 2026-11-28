
import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Laptop Service Center in OMR Chennai | iFlow Systems",
  description:
    "iFlow Systems OMR Branch in Thoraipakkam offers expert laptop repair for all major brands. Free diagnosis, free pickup & drop, genuine-grade parts and 30-day service warranty.",
  alternates: {
    canonical: "https://iflowsystems.co.in/omr",
  },
  openGraph: {
    title: "Laptop Service Center in OMR Chennai | iFlow Systems",
    description: "Visit iFlow Systems OMR Thoraipakkam for expert laptop repair, free diagnosis, pickup and drop support.",
    url: "https://iflowsystems.co.in/omr",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Laptop Service Center in OMR Chennai | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Laptop Service Center in OMR Chennai | iFlow Systems",
    description: "Visit iFlow Systems OMR Thoraipakkam for expert laptop repair, free diagnosis, pickup and drop support.",
    images: ["/hero-bg.png"],
  },
};

const branchAddress =
  "3/828, Pillayar Kovil St, Mettukuppam, OMR, Thoraipakkam, Greater Chennai, Tamil Nadu 600097";

const mapQuery = encodeURIComponent(branchAddress);

const services = [
  "Laptop Screen Replacement",
  "Battery Replacement",
  "Chip-Level Motherboard Repair",
  "Keyboard & Touchpad Repair",
  "Data Recovery",
  "Overheating & Cleaning",
  "OS & Software Support",
  "Hinge & Body Repair",
];

const areas = [
  "Thoraipakkam",
  "Sholinganallur",
  "Perungudi",
  "Karapakkam",
  "Mettukuppam",
  "Kandhanchavadi",
  "Okkiyampet",
  "Velachery",
  "Tharamani",
  "Semmancheri",
  "Madipakkam",
  "Pallikaranai",
];

const brands = ["Dell", "HP", "Lenovo", "Acer", "Asus"];

const faqs = [
  {
    question: "Where is iFlow Systems OMR Branch located?",
    answer: `Our OMR Branch is located at ${branchAddress}.`,
  },
  {
    question: "Do you provide free laptop diagnosis?",
    answer:
      "Yes. Every laptop is diagnosed at no charge. We confirm the exact repair cost before any repair work begins.",
  },
  {
    question: "Do you offer laptop pickup and drop in OMR?",
    answer:
      "Yes. Free laptop pickup and drop is available across selected OMR and nearby service areas. Contact us to check availability and arrange a convenient pickup.",
  },
  {
    question: "Which laptop brands do you repair?",
    answer:
      "We service Dell, HP, Lenovo, Acer, Asus and other major laptop brands.",
  },
  {
    question: "How long does laptop repair take?",
    answer:
      "Most screen, battery, keyboard and software repairs can be completed the same day. Complex motherboard repairs may take 1 to 2 days.",
  },
  {
    question: "What warranty do you provide?",
    answer:
      "Our repairs come with a 30-day service warranty. If the same issue repeats within the warranty period, we fix it free of charge.",
  },
];

export default function OMRPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#EAF4E2] via-white to-[#F1F3F0] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              IFLOW SYSTEMS Ã‚Â· OMR BRANCH Ã‚Â· THORAIPAKKAM
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-gray-800 sm:text-5xl lg:text-6xl">
              Laptop Service Center in OMR, Chennai
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              Expert laptop repair at our OMR workshop in Thoraipakkam.
              All major brands, free diagnosis, genuine-grade parts and a
              30-day service warranty. Walk in or book a free pickup across
              selected OMR areas.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:+917824000011"
                className="rounded-full bg-green-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-green-800"
              >
                Ã°Å¸â€œÅ¾ Call OMR: 078240 00011
              </a>
<a
                href="tel:+919941136404"
                className="rounded-full bg-green-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-green-800"
              >
                Ã°Å¸â€œÅ¾ Call OMR: 099411 36404
              </a>

              <a
                href="https://wa.me/917824000011"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-green-600 bg-white px-7 py-3.5 text-sm font-bold text-green-700 transition hover:bg-green-600 hover:text-white"
              >
                Ã°Å¸â€™Â¬ WhatsApp
              </a>
<a
                href="https://wa.me/919941136404"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-green-600 bg-white px-7 py-3.5 text-sm font-bold text-green-700 transition hover:bg-green-600 hover:text-white"
              >
                Ã°Å¸â€™Â¬ WhatsApp
              </a>

              <Link
                href="/book-service"
                className="rounded-full border-2 border-green-700 px-7 py-3.5 text-sm font-bold text-green-700 transition hover:bg-green-700 hover:text-white"
              >
                Ã°Å¸Å¡â€” Book Free Pickup
              </Link>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Ã¢Â­Â", "4.9Ã¢Ëœâ€¦", "Google Rating"],
              ["Ã°Å¸â€™Â¬", "139+", "Reviews"],
              ["Ã°Å¸Ââ€ ", "14+", "Years Expertise"],
              ["Ã°Å¸â€™Â»", "20K+", "Laptops Repaired"],
              ["Ã°Å¸Å¡â€”", "FREE", "Pickup & Drop"],
            ].map(([icon, value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="text-2xl">{icon}</div>
                <div className="mt-2 text-2xl font-extrabold text-gray-800">
                  {value}
                </div>
                <div className="mt-1 text-sm text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANCH INFO */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              OMR BRANCH
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
              iFlow Systems Laptop Service Center in Thoraipakkam
            </h2>

            <p className="mt-4 text-gray-600">
              Convenient laptop repair service for customers across OMR,
              Thoraipakkam and nearby Chennai areas.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* ADDRESS AND MAP */}
            <div className="rounded-3xl border border-gray-200 bg-[#F4F8F0] p-8">
              <h3 className="text-2xl font-bold text-gray-800">
                Ã°Å¸â€œÂ Branch Information
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-green-700">
                    Address
                  </p>
                  <p className="mt-1 leading-7 text-gray-600">
                    {branchAddress}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-green-700">
                    Phone
                  </p>
                  <a
                    href="tel:+917824000011"
                    className="mt-1 inline-block font-semibold text-green-700 hover:text-green-900"
                  >
                    078240 00011
                  </a>
<a
                    href="tel:+919941136404"
                    className="mt-1 inline-block font-semibold text-green-700 hover:text-green-900"
                  >
                    099411 36404
                  </a>
                </div>

                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-green-700">
                    Working Hours
                  </p>
                  <p className="mt-1 text-gray-600">
                    Monday Ã¢â‚¬â€œ Saturday: 10:00 AM Ã¢â‚¬â€œ 9:00 PM
                    <br />
                    Sunday: 11:00 AM Ã¢â‚¬â€œ 5:00 PM
                  </p>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-block rounded-full bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
              >
                Ã°Å¸â€œÂ Get Directions
              </a>

              {/* GOOGLE MAP */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <iframe
                  title="iFlow Systems OMR Branch Google Map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <p className="mt-3 text-center text-sm text-gray-500">
                Ã°Å¸â€œÂ Find our iFlow Systems OMR Branch in Thoraipakkam
              </p>
            </div>

            {/* SERVICE PROMISE */}
            <div className="rounded-3xl border border-green-100 bg-[#EAF4E2] p-8">
              <h3 className="text-2xl font-bold text-gray-800">
                Why Choose Our OMR Branch?
              </h3>

              <div className="mt-6 space-y-4">
                {[
                  "Ã°Å¸â€Â Free diagnosis before repair",
                  "Ã°Å¸Å¡â€” Free pickup and drop across selected OMR areas",
                  "Ã°Å¸â€Â§ Experienced laptop repair technicians",
                  "Ã°Å¸â€ºÂ¡Ã¯Â¸Â 30-day service warranty",
                  "Ã¢Å¡Â¡ Same-day repairs for many common issues",
                  "Ã°Å¸â€Â¬ Chip-level motherboard repair expertise",
                  "Ã°Å¸â€™Â» Dell, HP, Lenovo, Acer, Asus and other brands",
                  "Ã°Å¸â€™Â° Exact cost confirmed before repair",
                ].map((item) => (
                  <p key={item} className="text-gray-700">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F3F5F2] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              LAPTOP REPAIR SERVICES
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
              Complete Laptop Repair Services in OMR
            </h2>

            <p className="mt-4 text-gray-600">
              From screen and battery replacement to chip-level motherboard
              repair, our Thoraipakkam workshop handles a wide range of
              laptop issues.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-500 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4E2] font-bold text-green-800">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-800">
                  {service}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Professional diagnosis and repair at our OMR workshop.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            BRANDS WE SERVICE
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
            Laptop Brands We Repair in OMR
          </h2>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {brands.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-gray-200 bg-white px-7 py-3 font-bold text-gray-800 shadow-sm transition hover:border-green-500 hover:bg-[#F4F8F0]"
              >
                {brand}
              </span>
            ))}
          </div>

          <p className="mt-6 text-gray-600">
            We also service other major laptop brands. Contact our OMR branch
            to discuss your laptop model and issue.
          </p>
        </div>
      </section>

      {/* AREAS SERVED */}
      <section className="bg-[#F3F5F2] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              AREAS WE SERVE
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
              Laptop Repair Across OMR, Chennai
            </h2>

            <p className="mt-4 text-gray-600">
              Our OMR branch serves customers across Thoraipakkam and
              surrounding OMR areas. Contact us to check free pickup and
              drop availability in your area.
            </p>
          </div>

          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-green-100 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:border-green-500 hover:bg-[#EAF4E2]"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FREE PICKUP CTA */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-green-700 to-[#80C41C] px-8 py-12 text-center text-white shadow-xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Don&apos;t Want to Visit the Service Center?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-white/95">
            Book our free laptop pickup and drop service in selected service
            areas. We collect your laptop, diagnose and repair it at our
            workshop, then deliver it back after testing.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/book-service"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-green-800 transition hover:bg-gray-100"
            >
              Ã°Å¸Å¡â€” Book Free Pickup
            </Link>

            <a
              href="https://wa.me/917824000011"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-green-800"
            >
              Ã°Å¸â€™Â¬ WhatsApp OMR
            </a>
<a
              href="https://wa.me/919941136404"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-white px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-green-800"
            >
              Ã°Å¸â€™Â¬ WhatsApp OMR
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F3F5F2] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
              FAQ
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
              OMR Laptop Repair Ã¢â‚¬â€œ Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <summary className="cursor-pointer list-none pr-6 text-lg font-bold text-gray-800 marker:text-green-700">
                  {faq.question}
                </summary>

                <p className="mt-4 leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            NEED LAPTOP REPAIR?
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
            Laptop Issue? Visit iFlow Systems OMR.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Get a free diagnosis at our Thoraipakkam workshop or check
            availability for free pickup in your area.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+917824000011"
              className="rounded-full bg-green-700 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-green-800"
            >
              Ã°Å¸â€œÅ¾ 078240 00011
            </a>
<a
              href="tel:+919941136404"
              className="rounded-full bg-green-700 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-green-800"
            >
              Ã°Å¸â€œÅ¾ 099411 36404
            </a>

            <Link
              href="/book-service"
              className="rounded-full border-2 border-green-600 px-7 py-3.5 text-sm font-bold text-green-700 transition hover:bg-green-600 hover:text-white"
            >
              Ã°Å¸Å¡â€” Book Free Pickup
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
