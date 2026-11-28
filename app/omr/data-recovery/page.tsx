
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "OMR Laptop Data Recovery in Thoraipakkam | iFlow Systems",
  description:
    "Get laptop HDD, SSD, external drive and memory card data recovery assessment at iFlow Systems OMR, Thoraipakkam, Chennai.",
  alternates: {
    canonical: "https://iflowsystems.co.in/omr/data-recovery",
  },
  openGraph: {
    title: "OMR Laptop Data Recovery in Thoraipakkam | iFlow Systems",
    description: "Get laptop HDD, SSD, external drive and memory card data recovery assessment at iFlow Systems OMR, Chennai.",
    url: "https://iflowsystems.co.in/omr/data-recovery",
    siteName: "iFlow Systems",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "OMR Laptop Data Recovery in Thoraipakkam | iFlow Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "OMR Laptop Data Recovery in Thoraipakkam | iFlow Systems",
    description: "Get laptop HDD, SSD, external drive and memory card data recovery assessment at iFlow Systems OMR, Chennai.",
    images: ["/hero-bg.png"],
  },
};

const devices = [
  "Laptop HDD",
  "Laptop SSD",
  "Desktop HDD / SSD",
  "External HDD",
  "External SSD",
  "USB Pen Drives",
  "SD / microSD Memory Cards",
  "RAID / NAS Storage",
];

const issues = [
  "Hard drive not detected or showing read errors",
  "SSD failure or inaccessible files",
  "External hard drive not opening",
  "Accidentally deleted files and folders",
  "Formatted drives or partitions",
  "Pen drive asking to format",
  "Memory card errors or unreadable files",
  "RAID / NAS storage access problems",
];

const areas = [
  "Thoraipakkam",
  "Mettukuppam",
  "Perungudi",
  "Kandanchavadi",
  "Karapakkam",
  "Sholinganallur",
  "Velachery",
  "Madipakkam",
  "Chemmancheri",
  "Navalur",
  "Siruseri",
  "Taramani",
];

const steps = [
  {
    number: "01",
    title: "Device Inspection",
    description:
      "We inspect your storage device and understand the reported data loss problem.",
  },
  {
    number: "02",
    title: "Technical Diagnosis",
    description:
      "Our team checks the device condition and identifies possible causes of data loss.",
  },
  {
    number: "03",
    title: "Recovery Assessment",
    description:
      "We assess the possibility of recovering your data and communicate the findings.",
  },
  {
    number: "04",
    title: "Recovery Work",
    description:
      "Recovery work is carried out after approval, wherever technically feasible.",
  },
  {
    number: "05",
    title: "Data Verification",
    description:
      "Recovered data is checked wherever recovery is successful.",
  },
];

const faqs = [
  {
    question: "Where can I get data recovery near Thoraipakkam?",
    answer:
      "You can visit iFLOW Systems OMR branch at Mettukuppam, Thoraipakkam, Chennai, for storage device inspection and data recovery assessment.",
  },
  {
    question: "Do you assess HDDs and SSDs near Karapakkam?",
    answer:
      "Yes. We accept laptop, desktop and external HDDs and SSDs for technical assessment at our OMR branch.",
  },
  {
    question: "Can you check an external hard drive that is not detected?",
    answer:
      "Yes. We can inspect inaccessible external drives and assess whether recovery is technically possible.",
  },
  {
    question: "Do you accept USB pen drives and memory cards?",
    answer:
      "Yes. USB pen drives and SD or microSD memory cards are accepted for assessment.",
  },
  {
    question: "Is data recovery handled at your own lab?",
    answer:
      "Data recovery is handled through iFLOW Systems' own lab facility at the OMR branch.",
  },
  {
    question: "Is complete data recovery guaranteed?",
    answer:
      "No. Recovery cannot be guaranteed. The possibility depends on the device condition, type of damage, storage technology and whether new data has overwritten the lost information.",
  },
];

export default function OMRDataRecoveryPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-gray-800">
        {/* Hero */}
        <section className="bg-gradient-to-br from-green-50 via-white to-lime-50 px-6 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="mb-4 inline-flex rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-700">
                iFLOW Systems Ã‚Â· OMR Chennai
              </p>

              <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
                Data Recovery Services in{" "}
                <span className="text-green-600">OMR Chennai</span>
              </h1>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                Looking for data recovery in OMR? iFLOW Systems provides
                lab-based data recovery assessment for laptop and desktop
                HDDs, SSDs, external drives, pen drives and memory cards at
                our OMR branch in Thoraipakkam.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:+917824000011"
                  className="rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
                >
                  Call OMR Branch
                </a>
<a
                  href="tel:+919941136404"
                  className="rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
                >
                  Call OMR Branch
                </a>

                <a
                  href="https://wa.me/917824000011"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-green-600 bg-white px-7 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
                >
                  WhatsApp Us
                </a>
<a
                  href="https://wa.me/919941136404"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-green-600 bg-white px-7 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-6 py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 font-semibold uppercase tracking-wider text-green-600">
                Data Recovery Ã¢â‚¬â€œ OMR
              </p>

              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Professional Data Recovery Assessment in Thoraipakkam
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Lost files, inaccessible drives and storage device errors can
                interrupt your personal or business work. Our OMR branch
                provides technical inspection and recovery assessment through
                its own lab facility.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                We assess common data loss situations involving hard drives,
                SSDs, external storage devices, USB pen drives and memory
                cards.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Recovery depends on the device condition, storage technology,
                extent of damage and whether lost data has been overwritten.
                Complete recovery cannot be guaranteed.
              </p>
            </div>

            <div className="rounded-3xl border border-green-100 bg-green-50 p-8">
              <h3 className="text-2xl font-bold text-gray-900">
                Storage Devices We Assess
              </h3>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {devices.map((device) => (
                  <div
                    key={device}
                    className="rounded-xl border border-green-100 bg-white p-4 text-sm font-medium text-gray-700"
                  >
                    <span className="mr-2 text-green-600">Ã¢Å“â€œ</span>
                    {device}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Common issues */}
        <section className="bg-gray-50 px-6 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="mb-3 font-semibold uppercase tracking-wider text-green-600">
                Common Data Loss Problems
              </p>

              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Is Your Storage Device Facing These Problems?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Our OMR branch accepts storage devices for assessment when
                customers experience issues such as:
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {issues.map((issue) => (
                <div
                  key={issue}
                  className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <span className="text-xl text-green-600">Ã¢Å“â€œ</span>
                  <p className="font-medium text-gray-700">{issue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="px-6 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 font-semibold uppercase tracking-wider text-green-600">
                Our Process
              </p>

              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                How Our Data Recovery Assessment Works
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                We follow a device inspection and assessment process before
                proceeding with recovery work.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm"
                >
                  <p className="text-3xl font-bold text-green-600">
                    {step.number}
                  </p>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Areas */}
        <section className="bg-green-50 px-6 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="mb-3 font-semibold uppercase tracking-wider text-green-600">
                OMR Service Coverage
              </p>

              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Data Recovery Assessment Across OMR Locations
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Customers from the following areas can contact or visit our
                OMR branch for data recovery assessment.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {areas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-green-200 bg-white px-5 py-3 font-medium text-gray-700"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Branch details */}
        <section className="px-6 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-3xl bg-gray-900 p-8 text-white md:p-12">
              <p className="font-semibold uppercase tracking-wider text-lime-400">
                Visit iFLOW Systems
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Our OMR Branch Ã¢â‚¬â€œ Thoraipakkam
              </h2>

              <p className="mt-5 max-w-3xl leading-8 text-gray-300">
                3/828, Pillayar Kovil Street, Mettukuppam, OMR, Thoraipakkam,
                Greater Chennai, Tamil Nadu 600097.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:+917824000011"
                  className="rounded-lg bg-lime-500 px-6 py-3 font-semibold text-gray-900 transition hover:bg-lime-400"
                >
                  +91 78240 00011
                </a>
<a
                  href="tel:+919941136404"
                  className="rounded-lg bg-lime-500 px-6 py-3 font-semibold text-gray-900 transition hover:bg-lime-400"
                >
                  +91 99411 36404
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=3%2F828%2C+Pillayar+Kovil+Street%2C+Mettukuppam%2C+Thoraipakkam%2C+Chennai+600097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-gray-50 px-6 py-16 lg:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="mb-3 font-semibold uppercase tracking-wider text-green-600">
                FAQs
              </p>

              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Data Recovery Ã¢â‚¬â€œ Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-gray-200 bg-white p-6"
                >
                  <summary className="cursor-pointer list-none pr-6 font-semibold text-gray-900 marker:hidden">
                    {faq.question}
                    <span className="float-right text-xl text-green-600 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 leading-7 text-gray-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Important note */}
        <section className="px-6 py-12">
          <div className="mx-auto max-w-5xl rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900">
              Important: Protect Your Lost Data
            </h2>

            <p className="mt-3 leading-7 text-gray-700">
              If your storage device has lost data, avoid experimenting with
              it. Do not format the device, reinstall the operating system or
              save new files to it. Continued use may overwrite data and
              affect recovery possibilities.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-green-700 to-green-600 px-6 py-16 text-center text-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold md:text-4xl">
              Need Data Recovery Assistance in OMR?
            </h2>

            <p className="mt-5 leading-7 text-green-50">
              Contact iFLOW Systems to discuss your storage device issue and
              arrange an assessment at our Thoraipakkam branch.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="tel:+917824000011"
                className="rounded-lg bg-white px-7 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
              >
                Call Now
              </a>
<a
                href="tel:+919941136404"
                className="rounded-lg bg-white px-7 py-3.5 font-semibold text-green-700 transition hover:bg-green-50"
              >
                Call Now
              </a>

              <a
                href="https://wa.me/917824000011"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                WhatsApp
              </a>
<a
                href="https://wa.me/919941136404"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                WhatsApp
              </a>

              <Link
                href="/data-recovery"
                className="rounded-lg border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Main Data Recovery Page
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
