
"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const devices = [
  { icon: "ðŸ’½", title: "Laptop HDD", description: "Hard drive data recovery assessment." },
  { icon: "âš¡", title: "Laptop SSD", description: "SSD detection and data access issues." },
  { icon: "ðŸ—„ï¸Â", title: "External HDD", description: "External hard drive errors and inaccessible files." },
  { icon: "ðŸ’¿", title: "External SSD", description: "External SSD data recovery assessment." },
  { icon: "ðŸ”Œ", title: "Pen Drive", description: "USB drive errors and inaccessible files." },
  { icon: "ðŸ’¾", title: "Memory Card", description: "SD and microSD card data recovery assessment." },
  { icon: "ðŸ–¥ï¸Â", title: "Desktop HDD / SSD", description: "Desktop storage device assessment." },
  { icon: "ðŸ—‚ï¸Â", title: "RAID / NAS", description: "Contact us with your system details before making changes." },
];

const problems = [
  "Accidentally deleted files or folders",
  "Formatted drives or partitions",
  "Hard drive not detected",
  "SSD not appearing on the computer",
  "External hard drive errors",
  "Pen drive asking to be formatted",
  "Unreadable SD or microSD cards",
  "Corrupted partitions or file systems",
  "Unusual read errors",
  "Files inaccessible after a system problem",
];

const process = [
  {
    number: "01",
    title: "Device Inspection",
    description: "We inspect the storage device and understand the reported problem.",
  },
  {
    number: "02",
    title: "Technical Diagnosis",
    description: "The device is assessed to identify possible causes of data loss.",
  },
  {
    number: "03",
    title: "Recovery Possibility Assessment",
    description: "We evaluate whether data recovery may be possible based on the device condition.",
  },
  {
    number: "04",
    title: "Recovery Work",
    description: "Recovery work is carried out after approval, where recovery is feasible.",
  },
  {
    number: "05",
    title: "Recovered Data Verification",
    description: "Where recovery is successful, the recovered data is checked.",
  },
];

const faqs = [
  {
    question: "Can you recover data from a hard drive that is not detected?",
    answer:
      "A hard drive that is not detected can be assessed. The cause may involve connections, electronics, firmware or mechanical issues. Recovery possibilities depend on the actual condition of the device.",
  },
  {
    question: "Can accidentally deleted files be recovered?",
    answer:
      "Deleted files may be recoverable depending on the storage device and whether new data has overwritten the deleted data. Avoid using the device after data loss.",
  },
  {
    question: "Can data be recovered from a formatted drive?",
    answer:
      "Recovery depends on the type of formatting, storage technology and whether new data has been written to the drive.",
  },
  {
    question: "Do you accept laptop and external SSDs?",
    answer:
      "Yes. Laptop, desktop and external SSDs can be submitted for assessment. Recovery possibilities depend on the SSD technology and failure condition.",
  },
  {
    question: "Can you assess pen drives and memory cards?",
    answer:
      "Yes. USB pen drives and SD or microSD memory cards are accepted for data recovery assessment.",
  },
  {
    question: "Is data recovery guaranteed?",
    answer:
      "No. Data recovery cannot be guaranteed in every case. The result depends on the device condition, type of damage and whether data has been overwritten.",
  },
  {
    question: "Where is data recovery handled?",
    answer:
      "Data recovery services are handled through iFLOW Systems' own lab facilities at both ECR and OMR branches.",
  },
];

export default function DataRecoveryPage() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      customerName: String(formData.get("customerName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      storageDevice: String(formData.get("storageDevice") || ""),
      problemType: String(formData.get("problemType") || ""),
      branch: String(formData.get("branch") || ""),
      message: String(formData.get("message") || ""),
    };

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/data-recovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your request.");
      }

      setMessage(result.message);
      form.reset();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="bg-white text-[#26332b]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#f1f8e9] px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#619b20] shadow-sm">
                iFLOW SYSTEMS Â· DATA RECOVERY
              </span>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#203c27] md:text-6xl">
                Data Recovery Services in Chennai
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                Professional data recovery assessment for HDDs, SSDs, external
                drives, pen drives and memory cards at our ECR and OMR branches.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#request"
                  className="rounded-lg bg-[#80c41c] px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-[#69a817]"
                >
                  Request an Assessment
                </a>

                <a
                  href="#branches"
                  className="rounded-lg border border-[#80c41c] bg-white px-7 py-3.5 font-semibold text-[#477b1b] transition hover:bg-[#f7fbf2]"
                >
                  Explore Our Branches
                </a>
              </div>

              <p className="mt-6 text-sm leading-6 text-gray-500">
                Recovery possibilities depend on the storage device condition.
                Successful recovery is not guaranteed.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-white p-8 shadow-xl shadow-green-900/10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#f1f8e9] p-6 text-center">
                    <span className="text-4xl">ðŸ’½</span>
                    <h3 className="mt-3 font-bold text-[#315b28]">HDD</h3>
                    <p className="mt-1 text-sm text-gray-500">Storage assessment</p>
                  </div>
                  <div className="rounded-2xl bg-[#f1f8e9] p-6 text-center">
                    <span className="text-4xl">âš¡</span>
                    <h3 className="mt-3 font-bold text-[#315b28]">SSD</h3>
                    <p className="mt-1 text-sm text-gray-500">Storage assessment</p>
                  </div>
                  <div className="rounded-2xl bg-[#f1f8e9] p-6 text-center">
                    <span className="text-4xl">ðŸ”Œ</span>
                    <h3 className="mt-3 font-bold text-[#315b28]">USB Drives</h3>
                    <p className="mt-1 text-sm text-gray-500">Data access issues</p>
                  </div>
                  <div className="rounded-2xl bg-[#f1f8e9] p-6 text-center">
                    <span className="text-4xl">ðŸ’¾</span>
                    <h3 className="mt-3 font-bold text-[#315b28]">Memory Cards</h3>
                    <p className="mt-1 text-sm text-gray-500">File recovery assessment</p>
                  </div>
                </div>
                <div className="mt-5 rounded-xl bg-[#203c27] px-5 py-4 text-center text-white">
                  <p className="font-semibold">ECR & OMR Lab Facilities</p>
                  <p className="mt-1 text-sm text-green-100">
                    Data recovery assessment at both branches
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
              About Our Service
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
              Professional Data Recovery Assessment
            </h2>
            <p className="mt-6 text-base leading-8 text-gray-600">
              Losing important files can be stressful. iFLOW Systems provides
              data recovery assessment in Chennai for storage devices that are
              inaccessible, not detected, showing errors or affected by
              accidental deletion. Our work is handled through our own lab
              facilities at both ECR and OMR branches.
            </p>
          </div>
        </section>

        {/* DEVICES */}
        <section className="bg-[#f7faf5] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
                Supported Storage Devices
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
                What Devices Can Be Assessed?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
                We assess different types of storage devices based on their
                condition and reported data loss issue.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {devices.map((device) => (
                <div
                  key={device.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-4xl">{device.icon}</span>
                  <h3 className="mt-5 text-lg font-bold text-[#315b28]">
                    {device.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {device.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMMON PROBLEMS */}
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
                Common Data Loss Problems
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
                Lost or Inaccessible Data?
              </h2>
              <p className="mt-5 leading-8 text-gray-600">
                Different storage problems can make your important files
                inaccessible. Our team can inspect the device and assess the
                possible recovery options.
              </p>
              <a
                href="#request"
                className="mt-7 inline-block rounded-lg bg-[#80c41c] px-7 py-3.5 font-semibold text-white transition hover:bg-[#69a817]"
              >
                Request Device Assessment
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {problems.map((problem) => (
                <div
                  key={problem}
                  className="flex items-start gap-3 rounded-xl bg-[#f5f9f1] p-4"
                >
                  <span className="font-bold text-[#80c41c]">âœ“</span>
                  <p className="text-sm leading-6 text-gray-700">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-[#203c27] px-6 py-20 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#b8e77b]">
                Our Approach
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Our Data Recovery Process
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-100">
                Every device is assessed before recovery work begins. The next
                steps depend on the device condition and recovery feasibility.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {process.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6"
                >
                  <span className="text-3xl font-bold text-[#a9df5e]">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-green-100">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
                Why iFLOW Systems
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
                A Careful Approach to Your Storage Devices
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["ðŸ¢", "Own Lab Facilities", "Data recovery work is handled through our own lab facilities at both branches."],
                ["ðŸ”Â", "Inspection First", "Devices are assessed before deciding on possible recovery work."],
                ["ðŸ’¾", "Multiple Storage Types", "We assess HDDs, SSDs, external drives, pen drives and memory cards."],
                ["ðŸ¤Â", "Clear Communication", "Recovery possibilities depend on the device condition and technical assessment."],
              ].map(([icon, title, description]) => (
                <div key={title} className="rounded-2xl bg-[#f5f9f1] p-7">
                  <span className="text-4xl">{icon}</span>
                  <h3 className="mt-5 text-lg font-bold text-[#315b28]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BRANCHES */}
        <section id="branches" className="bg-[#f7faf5] px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
                Visit Our Branches
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
                Data Recovery in ECR & OMR, Chennai
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
                Data recovery assessment is available through our own lab
                facilities at both iFLOW Systems branches.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                <span className="rounded-full bg-[#edf7e4] px-4 py-2 text-sm font-semibold text-[#5c921e]">
                  ECR Branch
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[#203c27]">
                  Data Recovery Services in ECR
                </h3>
                <p className="mt-4 leading-7 text-gray-600">
                  Serving Neelankarai, Kottivakkam, Palavakkam, Thiruvanmiyur,
                  Injambakkam, Akkarai, Panaiyur and Uthandi.
                </p>
                <Link
                  href="/ecr/data-recovery"
                  className="mt-7 inline-flex rounded-lg bg-[#80c41c] px-6 py-3 font-semibold text-white transition hover:bg-[#69a817]"
                >
                  Explore ECR Data Recovery â†’
                </Link>
              </div>

              <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                <span className="rounded-full bg-[#edf7e4] px-4 py-2 text-sm font-semibold text-[#5c921e]">
                  OMR Branch
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[#203c27]">
                  Data Recovery Services in OMR
                </h3>
                <p className="mt-4 leading-7 text-gray-600">
                  Serving Thoraipakkam, Mettukuppam, Perungudi, Kandanchavadi,
                  Karapakkam, Sholinganallur, Velachery, Madipakkam,
                  Chemmancheri, Navalur, Siruseri and Taramani.
                </p>
                <Link
                  href="/omr/data-recovery"
                  className="mt-7 inline-flex rounded-lg bg-[#80c41c] px-6 py-3 font-semibold text-white transition hover:bg-[#69a817]"
                >
                  Explore OMR Data Recovery â†’
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
                FAQs
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-gray-200 bg-white p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#315b28]">
                    {faq.question}
                    <span className="text-xl text-[#80c41c] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* REQUEST FORM */}
        <section id="request" className="bg-[#f1f8e9] px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#80a944]">
                Get in Touch
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#203c27] md:text-4xl">
                Request a Data Recovery Assessment
              </h2>
              <p className="mt-5 leading-8 text-gray-600">
                Tell us about your storage device and the problem you are
                experiencing. Our team can assess the reported issue and explain
                the possible next steps.
              </p>

              <div className="mt-8 rounded-2xl bg-white p-6">
                <h3 className="font-bold text-[#315b28]">
                  Important: Protect Your Data
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-600">
                  <li>â€¢ Avoid formatting the affected storage device.</li>
                  <li>â€¢ Avoid saving new files to the device.</li>
                  <li>â€¢ Avoid reinstalling the operating system on the affected drive.</li>
                  <li>â€¢ Continued use may overwrite data that could otherwise be recoverable.</li>
                </ul>
              </div>

              <p className="mt-6 text-sm leading-7 text-gray-500">
                Please remember that data recovery depends on the device
                condition, type of damage and whether data has been overwritten.
                Recovery is not guaranteed.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white p-7 shadow-lg shadow-green-900/5 md:p-9"
            >
              <h3 className="text-2xl font-bold text-[#203c27]">
                Device Details
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Fill in the details for an assessment request.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Customer Name *
                  </label>
                  <input
                    required
                    type="text" name="customerName"
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#80c41c]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel" name="phone"
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#80c41c]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email" name="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#80c41c]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Storage Device Type *
                  </label>
                  <select
                    required
                    defaultValue="" name="storageDevice"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#80c41c]"
                  >
                    <option value="" disabled>Select device type</option>
                    <option>Laptop HDD</option>
                    <option>Laptop SSD</option>
                    <option>External HDD</option>
                    <option>External SSD</option>
                    <option>Pen Drive</option>
                    <option>Memory Card (SD / microSD)</option>
                    <option>Desktop HDD / SSD</option>
                    <option>RAID / NAS</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Data Loss Problem *
                  </label>
                  <select
                    required
                    defaultValue="" name="problemType"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#80c41c]"
                  >
                    <option value="" disabled>Select the problem</option>
                    <option>Accidentally deleted files</option>
                    <option>Formatted drive</option>
                    <option>Device not detected</option>
                    <option>Drive asking to format</option>
                    <option>Corrupted files or partition</option>
                    <option>Read errors</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Preferred Branch *
                  </label>
                  <select
                    required
                    defaultValue="" name="branch"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#80c41c]"
                  >
                    <option value="" disabled>Select a branch</option>
                    <option value="ECR">ECR - Neelankarai</option>
                    <option value="OMR">OMR - Thoraipakkam</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Describe the Issue
                  </label>
                  <textarea
                    rows={4} name="message"
                    placeholder="Tell us what happened to your storage device..."
                    className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#80c41c]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-[#80c41c] px-6 py-4 font-bold text-white transition hover:bg-[#69a817]"
                >
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </button>

                {message && (
                  <p
                    role="status"
                    className="rounded-lg bg-[#fff8e8] p-4 text-sm leading-6 text-[#795b1d]"
                  >
                    {message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#203c27] px-6 py-16 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">
            Don&apos;t Experiment with a Device Containing Lost Data
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-green-100">
            Avoid formatting, reinstalling the operating system or saving new
            files to the affected device. Contact iFLOW Systems for a device
            assessment.
          </p>
          <a
            href="https://wa.me/917824000011"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-lg bg-[#80c41c] px-8 py-4 font-bold text-white transition hover:bg-[#69a817]"
          >
            Contact iFLOW Systems
          </a>
<a
            href="https://wa.me/919941136404"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-lg bg-[#80c41c] px-8 py-4 font-bold text-white transition hover:bg-[#69a817]"
          >
            WhatsApp: 099411 36404
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
}
