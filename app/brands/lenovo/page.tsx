
"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const series = [
  { name: "IdeaPad", description: "Everyday laptops", icon: "ðŸ’»" },
  { name: "ThinkPad", description: "Business laptops", icon: "ðŸ’¼" },
  { name: "Yoga", description: "Premium 2-in-1 laptops", icon: "âœ¨" },
  { name: "ThinkBook", description: "Professional laptops", icon: "ðŸ–¥ï¸" },
  { name: "Legion", description: "Gaming laptops", icon: "ðŸŽ®" },
  { name: "LOQ", description: "Performance gaming laptops", icon: "ðŸ”¥" },
];

const issues = [
  { name: "Laptop not turning on", icon: "âš¡", detail: "Power and startup problems" },
  { name: "Screen / Display issue", icon: "ðŸ–¥ï¸", detail: "Cracked, blank or flickering screen" },
  { name: "Battery not charging", icon: "ðŸ”‹", detail: "Battery and charging problems" },
  { name: "Keyboard / Touchpad issue", icon: "âŒ¨ï¸", detail: "Keys and touchpad not responding" },
  { name: "Overheating / Fan noise", icon: "ðŸ”¥", detail: "Heating and cooling problems" },
  { name: "Slow performance", icon: "ðŸš€", detail: "Slow startup and system performance" },
  { name: "Motherboard issue", icon: "ðŸ§©", detail: "Hardware and board-level problems" },
  { name: "Software related issues", icon: "ðŸ› ï¸", detail: "Operating system and software support" },
];

const popularModels = [
  "Lenovo IdeaPad Slim 3",
  "Lenovo IdeaPad Slim 5",
  "Lenovo IdeaPad Flex 5",
  "Lenovo ThinkPad E14",
  "Lenovo ThinkPad T14",
  "Lenovo Yoga 7",
  "Lenovo Legion 5",
  "Lenovo LOQ 15",
];

const process = [
  { number: "01", title: "Book Your Service", description: "Share your laptop details and the issue you are facing." },
  { number: "02", title: "Diagnosis", description: "Our team checks your laptop and identifies the issue." },
  { number: "03", title: "Professional Repair", description: "Repair assistance based on the diagnosis and your approval." },
  { number: "04", title: "Quality Check", description: "Your laptop is tested after the repair process." },
  { number: "05", title: "Get Your Laptop Back", description: "Collect your laptop after the service is completed." },
];

const faqs = [
  {
    question: "Is my Lenovo laptop covered under warranty?",
    answer: "Warranty coverage depends on your Lenovo product and its warranty status. Please check with Lenovo or share your model details with our team.",
  },
  {
    question: "How long does a Lenovo laptop repair take?",
    answer: "Repair time depends on the issue, diagnosis and parts availability. Our team can provide an estimate after checking your laptop.",
  },
  {
    question: "Do you use genuine Lenovo parts?",
    answer: "Part availability and compatibility are confirmed during diagnosis. Please contact our team before proceeding with a replacement.",
  },
  {
    question: "Can I get pickup and drop service?",
    answer: "Pickup and drop availability depends on your location. Contact our team to confirm service availability in your area. Home service is not provided.",
  },
  {
    question: "Which Lenovo laptop models do you service?",
    answer: "We assist with supported Lenovo laptop models across IdeaPad, ThinkPad, Yoga, ThinkBook, Legion and LOQ series. Contact us to confirm your model.",
  },
];

function identifyLenovoSeries(modelName: string) {
  const normalized = modelName.toLowerCase();

  const matchedSeries = series.find((item) =>
    normalized.includes(item.name.toLowerCase())
  );

  return matchedSeries || null;
}

export default function LenovoServicePage() {
  const [selectedSeries, setSelectedSeries] = useState("");
  const [selectedIssue, setSelectedIssue] = useState("");
  const [model, setModel] = useState("");
  const [modelMessage, setModelMessage] = useState("");
  const [modelResult, setModelResult] = useState(false);
  const [showPopularModels, setShowPopularModels] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bookingUrl = "/book-service";

  const findModel = (value = model) => {
    const enteredModel = value.trim();

    if (!enteredModel) {
      setModelMessage("Please enter your Lenovo model name.");
      setModelResult(false);
      return;
    }

    setModel(enteredModel);
    setModelMessage("");
    setModelResult(true);
    setSelectedIssue("");
    setShowPopularModels(false);
  };

  const choosePopularModel = (selectedModel: string) => {
    setModel(selectedModel);
    setModelMessage("");
    setModelResult(true);
    setSelectedIssue("");
    setShowPopularModels(false);
  };

  const skipModel = () => {
    setModel("");
    setModelMessage("No problem! You can continue without entering your model.");
    setModelResult(false);
    setSelectedIssue("");
    setShowPopularModels(false);
  };

  const matchedSeries = modelResult ? identifyLenovoSeries(model) : null;

  const selectedSeriesName = matchedSeries?.name || "Manual Confirmation Needed";

  const getBookingUrl = () => {
    const params = new URLSearchParams();

    params.set("brand", "Lenovo");

    if (model.trim()) {
      params.set("model", model.trim());
    }

    if (matchedSeries) {
      params.set("series", matchedSeries.name);
    }

    if (selectedIssue) {
      params.set("issue", selectedIssue);
    }

    return `${bookingUrl}?${params.toString()}`;
  };

  return (
    <main className="min-h-screen bg-white font-sans text-[#171717]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F9E8] via-[#F7FCF4] to-white py-14 lg:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#7BB31A]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-[#7BB31A]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5EAA3] bg-white px-4 py-2 text-xs font-bold text-[#689E13] shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7BB31A]" />
              Lenovo Laptop Service Â· Chennai
            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Lenovo Laptop{" "}
              <span className="text-[#7BB31A]">Service in Chennai</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#555555]">
              Expert repair assistance and support for Lenovo IdeaPad, ThinkPad,
              Yoga, ThinkBook, Legion and LOQ laptops.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={bookingUrl}
                className="inline-flex items-center rounded-full bg-[#7BB31A] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7BB31A]/30 transition hover:-translate-y-0.5 hover:bg-[#689E13]"
              >
                Book a Service <span className="ml-2">â†’</span>
              </a>

              <a
                href="#lenovo-services"
                className="inline-flex items-center rounded-full border border-[#D0D4CE] bg-white px-7 py-3.5 text-sm font-bold text-[#262626] shadow-sm transition hover:border-[#7BB31A] hover:bg-[#F0F9E8]"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-[#689E13]">
              <span>âœ“ Skilled Technicians</span>
              <span>âœ“ Diagnosis Support</span>
              <span>âœ“ Multiple Lenovo Models</span>
            </div>
          </div>

          {/* SINGLE FLOATING LENOVO LAPTOP IMAGE */}
          <div className="relative flex items-center justify-center">
            <Image
              src="/lenovo-floating.png"
              alt="Lenovo Laptop"
              width={1536}
              height={1024}
              className="relative z-10 block h-auto w-[95%] max-w-[550px] object-contain drop-shadow-2xl animate-float"
            />
          </div>
        </div>
      </section>

      {/* CHOOSE YOUR LENOVO SERIES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#7BB31A]">
            Find Your Laptop
          </p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">
            Choose Your Lenovo Series
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {series.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setSelectedSeries(item.name);
                setModel("");
                setModelMessage("");
                setModelResult(false);
                setSelectedIssue("");
              }}
              className={`group rounded-2xl border p-5 text-center transition duration-200 hover:-translate-y-1 hover:border-[#7BB31A] hover:shadow-lg ${
                selectedSeries === item.name
                  ? "border-[#7BB31A] bg-[#F0F9E8] shadow-md"
                  : "border-[#E5E7EB] bg-white"
              }`}
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F9E8] text-2xl group-hover:bg-[#7BB31A]">
                {item.icon}
              </span>
              <h3 className="mt-4 text-base font-extrabold">{item.name}</h3>
              <p className="mt-1 text-xs text-[#777777]">{item.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* LENOVO MODEL FINDER */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-[#D5EAA3] bg-gradient-to-r from-[#EEF8E4] via-[#F4FBEB] to-[#E5F5D8] p-7 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#689E13]">
                IDENTIFY YOUR DEVICE
              </span>

              <h2 className="mt-2 text-3xl font-black text-[#171717] sm:text-4xl">
                Lenovo Model Finder
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#555555]">
                Enter your Lenovo laptop model or series name. This helps us
                understand which device you use.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  id="lenovo-model"
                  type="text"
                  value={model}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setModelMessage("");
                    setModelResult(false);
                    setSelectedIssue("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") findModel();
                  }}
                  placeholder="e.g. Lenovo IdeaPad Slim 3, ThinkPad E14..."
                  className="w-full rounded-full border border-[#D0D4CE] bg-white px-6 py-3.5 text-sm shadow-sm outline-none transition focus:border-[#7BB31A] focus:ring-2 focus:ring-[#7BB31A]/20"
                />

                <button
                  type="button"
                  onClick={() => findModel()}
                  className="shrink-0 rounded-full bg-[#7BB31A] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#689E13]"
                >
                  Find Model â†’
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
                <span className="text-[#888888]">or</span>

                <button
                  type="button"
                  onClick={() => setShowPopularModels(!showPopularModels)}
                  className="rounded-full border border-[#D5EAA3] bg-white px-4 py-1.5 text-[#689E13] shadow-sm hover:bg-[#F0F9E8]"
                >
                  ðŸ” Browse Popular Models
                </button>

                <button
                  type="button"
                  onClick={skipModel}
                  className="text-[#777777] underline underline-offset-2 hover:text-[#171717]"
                >
                  Skip for now
                </button>
              </div>

              {showPopularModels && (
                <div className="mt-4 rounded-2xl border border-[#D5EAA3] bg-white p-4 shadow-sm">
                  <p className="mb-3 text-xs font-bold text-[#171717]">
                    Select a popular model:
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {popularModels.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => choosePopularModel(item)}
                        className="rounded-full bg-[#F0F9E8] px-3.5 py-1.5 text-xs font-semibold text-[#689E13] hover:bg-[#7BB31A] hover:text-white"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {modelMessage && (
                <div className="mt-4 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#689E13] shadow-sm">
                  {modelMessage}
                </div>
              )}

              {/* MODEL SEARCH RESULT */}
              {modelResult && (
                <div className="mt-6 rounded-2xl border border-[#D5EAA3] bg-white p-5 shadow-md">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#689E13]">
                        MODEL SEARCH RESULT
                      </p>
                      <h3 className="mt-2 text-xl font-black text-[#171717]">
                        {model}
                      </h3>
                      <p className="mt-1 text-sm text-[#666666]">
                        Series:{" "}
                        <span className="font-bold text-[#689E13]">
                          {selectedSeriesName}
                        </span>
                      </p>
                    </div>

                    <span className="rounded-full bg-[#F0F9E8] px-3 py-1.5 text-xs font-bold text-[#689E13]">
                      Lenovo Laptop
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-[#666666]">
                    {matchedSeries
                      ? `${matchedSeries.description}. Select the repair issue below to continue with your service booking.`
                      : "We could not identify the series from the name entered. You can still continue with your model details. Our team can confirm compatibility during diagnosis."}
                  </p>

                  <div className="mt-5">
                    <p className="text-sm font-extrabold text-[#171717]">
                      Select your repair issue
                    </p>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {issues.map((issue) => (
                        <button
                          key={issue.name}
                          type="button"
                          onClick={() => setSelectedIssue(issue.name)}
                          className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-semibold transition ${
                            selectedIssue === issue.name
                              ? "border-[#7BB31A] bg-[#F0F9E8] text-[#689E13]"
                              : "border-[#E5E7EB] bg-white text-[#555555] hover:border-[#7BB31A]"
                          }`}
                        >
                          <span className="text-lg">{issue.icon}</span>
                          {issue.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <a
                    href={getBookingUrl()}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#7BB31A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#689E13]"
                  >
                    Book Service â†’
                  </a>

                  <p className="mt-2 text-center text-[11px] text-[#888888]">
                    {selectedIssue
                      ? `Selected issue: ${selectedIssue}`
                      : "You can select an issue before continuing."}
                  </p>
                </div>
              )}
            </div>

            {/* LENOVO MAGNIFYING GLASS */}
            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative h-64 w-64">
                <div className="absolute inset-0 z-10 flex items-center justify-center rounded-full bg-white/60 shadow-xl backdrop-blur-sm">
                  <div className="flex h-52 w-52 items-center justify-center rounded-full border-[4px] border-[#E2231A] bg-white shadow-inner">
                    <span className="text-4xl font-black tracking-tighter text-[#E2231A]">
                      Lenovo
                    </span>
                  </div>
                </div>

                <div className="absolute left-[194px] top-[198px] z-0 h-[85px] w-[27px] rotate-[-45deg] rounded-full bg-gradient-to-b from-[#444444] to-[#111111] shadow-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMON LENOVO PROBLEMS */}
      <section id="lenovo-services" className="bg-[#FAFAFA] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-widest text-[#7BB31A]">
              REPAIR ASSISTANCE
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Common Lenovo Laptop Problems
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {issues.map((issue) => (
              <button
                key={issue.name}
                type="button"
                onClick={() => setSelectedIssue(issue.name)}
                className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:border-[#7BB31A] hover:shadow-md ${
                  selectedIssue === issue.name
                    ? "border-[#7BB31A] bg-[#F0F9E8]"
                    : "border-[#E5E7EB] bg-white"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E8] text-xl">
                  {issue.icon}
                </span>

                <div>
                  <h3 className="text-sm font-extrabold">{issue.name}</h3>
                  <p className="mt-1 text-xs text-[#777777]">{issue.detail}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE PROCESS */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-widest text-[#7BB31A]">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Our Service Process
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-lg bg-[#7BB31A] px-3 py-1 text-xs font-black text-white">
                  STEP {step.number}
                </span>

                <h3 className="mt-4 text-base font-extrabold">{step.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#777777]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANCHES SECTION */}
      <section className="relative overflow-hidden bg-[#FAFAFA] py-16">
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#7BB31A]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#7BB31A]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#7BB31A]">
              VISIT US
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Our Chennai Branches
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#777777]">
              Connect with our team at either of our Chennai branches for
              laptop service and repair assistance.
            </p>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {[
              {
                branch: "OMR BRANCH",
                location: "Thoraipakkam",
                phone: "078240 00011",
                tel: "+917824000011",
                whatsapp: "917824000011",
                number: "01",
              },
              {
                branch: "ECR BRANCH",
                location: "Neelankarai",
                phone: "099411 36404",
                tel: "+919941136404",
                whatsapp: "919941136404",
                number: "02",
              },
            ].map((b) => (
              <div
                key={b.branch}
                className="group relative overflow-hidden rounded-[26px] border border-[#E5E7EB] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#7BB31A]/50 hover:shadow-xl sm:p-9"
              >
                <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-[#F0F9E8] transition duration-300 group-hover:scale-125" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#D5EAA3] bg-[#F0F9E8] px-4 py-2 text-[11px] font-black tracking-widest text-[#689E13]">
                      {b.branch}
                    </span>
                    <span className="text-4xl font-black text-[#E8F2DC]">
                      {b.number}
                    </span>
                  </div>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F0F9E8] text-[#689E13] transition duration-300 group-hover:bg-[#7BB31A] group-hover:text-white">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-[#171717] sm:text-3xl">
                        {b.location}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#888888]">
                        Chennai, Tamil Nadu
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 rounded-2xl bg-[#F8FAF6] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888]">
                      Contact Number
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#171717]">
                      {b.phone}
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <a
                      href={`tel:${b.tel}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7BB31A] px-4 py-3.5 text-xs font-bold text-white shadow-md shadow-[#7BB31A]/20 transition hover:-translate-y-0.5 hover:bg-[#689E13]"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03Z" />
                      </svg>
                      Call Branch
                    </a>

                    <a
                      href={`https://wa.me/${b.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25A45A] px-4 py-3.5 text-xs font-bold text-white shadow-md shadow-[#25A45A]/20 transition hover:-translate-y-0.5 hover:bg-[#1D8C4C]"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 0 0 5.84 1.49h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.18-3.5-8.44ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.23-.37a9.87 9.87 0 0 1-1.52-5.28c0-5.48 4.47-9.94 9.96-9.94a9.87 9.87 0 0 1 7.03 2.91 9.87 9.87 0 0 1 2.91 7.03c0 5.49-4.47 9.96-9.95 9.96Zm5.46-7.45c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                      WhatsApp Contact
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <h2 className="text-center text-3xl font-black sm:text-4xl">
          Lenovo Service FAQs
        </h2>

        <div className="mt-8 space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="rounded-xl border border-[#E5E7EB] bg-white"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left text-sm font-bold"
              >
                <span>{faq.question}</span>
                <span className="text-lg text-[#7BB31A]">
                  {openFaq === i ? "âˆ’" : "+"}
                </span>
              </button>

              {openFaq === i && (
                <div className="border-t border-[#E5E7EB] p-5 text-xs leading-6 text-[#666666]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-[#689E13] to-[#7BB31A] p-8 text-center text-white lg:flex lg:items-center lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">
              Need Help With Your Lenovo Laptop?
            </h2>
            <p className="mt-2 text-sm text-white/90">
              Tell us what is wrong. iFLOW Systems is here to assist you.
            </p>
          </div>

          <a
            href={bookingUrl}
            className="mt-6 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#171717] lg:mt-0"
          >
            Book a Service â†’
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
