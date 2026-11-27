
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Cpu, Database, Fan, HardDrive, Keyboard, Monitor, Settings } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import HomepageScrollExperience from "@/components/HomepageScrollExperience";
import AnimatedLaptopShowcase from "@/components/AnimatedLaptopShowcase";
import RepairProcessTrack from "@/components/RepairProcessTrack";

const services = [
  {
    title: "Laptop Screen Replacement",
    description:
      "Assessment and replacement support for cracked screens, flickering displays and screen faults.",
  },
  {
    title: "Laptop Battery Replacement",
    description:
      "Troubleshooting for poor battery backup, charging problems and batteries that no longer hold charge.",
  },
  {
    title: "Motherboard Repair",
    description:
      "Diagnosis for power failures, startup problems and supported motherboard faults.",
  },
  {
    title: "Software Support",
    description:
      "Operating system installation, software troubleshooting and slow laptop performance.",
  },
  {
    title: "SSD and RAM Upgrades",
    description:
      "Explore compatible storage and memory upgrades to improve everyday performance.",
  },
  {
    title: "Keyboard and Trackpad Repair",
    description:
      "Support for unresponsive keys, trackpad problems and laptop input issues.",
  },
  {
    title: "Data Recovery Assistance",
    description:
      "Assessment of supported storage problems and available data recovery options.",
  },
  {
    title: "Cleaning and Maintenance",
    description:
      "Laptop maintenance to help with ventilation, dust buildup and reliable operation.",
  },
];

const serviceIcons = [
  <Monitor key="monitor" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <BatteryCharging key="battery" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <Cpu key="cpu" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <Settings key="settings" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <HardDrive key="hard-drive" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <Keyboard key="keyboard" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <Database key="database" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
  <Fan key="fan" size={24} strokeWidth={1.8} className="text-[#80C41C]" aria-hidden="true" />,
];

const brands = [
  {
    name: "DELL",
    href: "/brands/dell",
    logo: "/dell-logo.jpg",
  },
  {
    name: "HP",
    href: "/brands/hp",
    logo: "/hp-logo.webp",
  },
  {
    name: "Lenovo",
    href: "/brands/lenovo",
    logo: "/lenovo-logo.png",
  },
  {
    name: "ASUS",
    href: "/brands/asus",
    logo: "/asus-logo.webp",
  },
  {
    name: "ACER",
    href: "/brands/acer",
    logo: "/acer-logo.svg",
  },
];

const repairSteps = [
  {
    number: "01",
    title: "Diagnosis",
    description:
      "Identify the symptoms and assess the possible cause of the laptop problem.",
  },
  {
    number: "02",
    title: "Repair Plan",
    description:
      "Discuss the findings, available repair options and relevant requirements.",
  },
  {
    number: "03",
    title: "Repair & Testing",
    description:
      "Carry out the agreed work and check relevant functions after repair.",
  },
  {
    number: "04",
    title: "Ready for Collection",
    description:
      "Receive an update when the agreed service is complete and collection can be arranged.",
  },
];

function FloatingRepairAccessories() {
  return (
    <div
      className="repair-accessory-stage relative mx-auto flex h-[190px] w-full max-w-[350px] items-center justify-center sm:h-[220px] lg:mx-0"
      role="img"
      aria-label="Floating laptop repair accessories including keyboard, mouse, USB cable, RAM, SSD and screwdriver"
    >
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0F8E9]/80 blur-3xl" />

      <div className="absolute bottom-7 left-1/2 h-8 w-[72%] -translate-x-1/2 rounded-[50%] bg-[#858585]/20 blur-xl" />

      {/* Keyboard */}
      <div className="accessory-float accessory-keyboard absolute left-[7%] top-[20%] z-10 w-[55%] -rotate-[9deg] rounded-xl border border-[#E3E5E3] bg-gradient-to-br from-white to-[#F4F5F4] p-2.5 shadow-[0_14px_25px_rgba(38,38,38,0.14)] sm:p-3">
        <div className="grid grid-cols-10 gap-[3px]">
          {Array.from({ length: 40 }).map((_, index) => (
            <span
              key={index}
              className="h-[5px] rounded-[2px] border border-[#E3E5E3] bg-white sm:h-[6px]"
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-center">
          <span className="h-[5px] w-[42%] rounded-sm border border-[#E3E5E3] bg-white sm:h-[6px]" />
        </div>
      </div>

      {/* Mouse */}
      <div className="accessory-float accessory-mouse absolute right-[9%] top-[14%] z-20 flex h-[64px] w-[43px] -rotate-[13deg] items-start justify-center rounded-[55%_55%_45%_45%] border border-[#E3E5E3] bg-gradient-to-br from-white via-[#F4F5F4] to-[#E3E5E3] shadow-[0_12px_20px_rgba(38,38,38,0.17)] sm:h-[75px] sm:w-[49px]">
        <div className="relative mt-2 h-[21px] w-[1px] bg-[#858585] sm:h-[24px]" />
        <div className="absolute left-1/2 top-2 h-[7px] w-[3px] -translate-x-1/2 rounded-full bg-[#80C41C]" />
      </div>

      {/* SSD */}
      <div className="accessory-float accessory-ssd absolute bottom-[23%] left-[12%] z-30 flex h-[48px] w-[82px] -rotate-[8deg] flex-col justify-between rounded-lg border border-[#858585] bg-gradient-to-br from-[#262626] to-[#171717] p-2 shadow-[0_10px_20px_rgba(23,23,23,0.2)] sm:h-[54px] sm:w-[92px]">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-black tracking-wider text-white">
            SSD
          </span>
          <span className="h-2 w-2 rounded-full bg-[#80C41C]" />
        </div>
        <div className="h-[2px] w-full bg-[#80C41C]/70" />
      </div>

      {/* RAM */}
      <div className="accessory-float accessory-ram absolute bottom-[17%] right-[10%] z-30 flex h-[22px] w-[100px] rotate-[9deg] items-center justify-around rounded-sm border border-[#5F9415] bg-gradient-to-b from-[#80C41C] to-[#5F9415] px-2 shadow-[0_9px_17px_rgba(38,38,38,0.19)] sm:h-[26px] sm:w-[115px]">
        {Array.from({ length: 8 }).map((_, index) => (
          <span
            key={index}
            className="h-2.5 w-2 rounded-[2px] border border-[#F0F8E9] bg-[#262626] sm:h-3 sm:w-2.5"
          />
        ))}
      </div>

      {/* USB cable */}
      <svg
        className="accessory-float accessory-cable absolute bottom-[30%] left-[43%] z-20 h-[78px] w-[100px] overflow-visible"
        viewBox="0 0 100 78"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 15 C10 48, 78 5, 78 42 C78 59, 48 60, 48 42"
          stroke="#858585"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M10 15 C10 48, 78 5, 78 42 C78 59, 48 60, 48 42"
          stroke="#E3E5E3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="3"
          y="5"
          width="14"
          height="12"
          rx="3"
          fill="#E3E5E3"
          stroke="#858585"
          strokeWidth="1.5"
        />
        <rect
          x="43"
          y="35"
          width="11"
          height="15"
          rx="3"
          fill="#80C41C"
          stroke="#5F9415"
          strokeWidth="1.5"
        />
      </svg>

      {/* Screwdriver */}
      <div className="accessory-float accessory-tool absolute right-[5%] top-[47%] z-20 flex -rotate-[37deg] items-center">
        <div className="h-[13px] w-[44px] rounded-full border border-[#5F9415] bg-gradient-to-b from-[#80C41C] to-[#5F9415] sm:w-[49px]" />
        <div className="h-[5px] w-[30px] bg-gradient-to-b from-[#E3E5E3] to-[#858585]" />
        <div className="h-[3px] w-[9px] bg-[#858585]" />
      </div>

      {/* Floating green accent dots */}
      <span className="accessory-dot absolute left-[4%] top-[47%] h-2 w-2 rounded-full bg-[#80C41C]" />
      <span className="accessory-dot accessory-dot-delay absolute right-[24%] top-[7%] h-1.5 w-1.5 rounded-full bg-[#5F9415]" />
      <span className="accessory-dot accessory-dot-delay-two absolute bottom-[10%] left-[42%] h-2 w-2 rounded-full bg-[#80C41C]" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-clip bg-white text-[#171717]">
      <LocalBusinessSchema />
      <Navbar />

      {/* HERO: ORIGINAL LAPTOP SCROLL EXPERIENCE PRESERVED */}
      <section id="home" className="scroll-mt-20">
        <HomepageScrollExperience />

        {/* MOVING LAPTOP BRAND LOGOS SHOWCASE */}
        <div id="brands" className="scroll-mt-20 overflow-hidden border-y border-[#E3E5E3] bg-white py-9">
          <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-[#858585]">
            Laptop Brands We Service
          </p>

          <div className="brand-marquee mt-7">
            <div className="brand-marquee-track">
              {[...brands, ...brands].map((brand, index) => (
                <Link
                  key={`${brand.name}-${index}`}
                  href={brand.href}
                  className="brand-marquee-item"
                  aria-label={`Explore ${brand.name} laptop services`}
                  title={`Explore ${brand.name}`}
                >
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    width={160}
                    height={75}
                    unoptimized
                    draggable={false}
                    className="brand-logo-image"
                  />
                </Link>
              ))}
            </div>
          </div>

          <p className="mx-auto mt-7 max-w-3xl px-6 text-center text-sm leading-7 text-[#858585]">
            iFlow Systems provides laptop repair and service assistance for
            supported models from popular laptop brands. Contact our team to
            discuss your device and its service requirements.
          </p>
        </div>
      </section>

      {/* REPAIR PROCESS AND SERVICES */}
      <section
        id="services"
        className="scroll-mt-20 bg-[#F4F5F4] px-6 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="flex min-w-0 items-center justify-center">
              <FloatingRepairAccessories />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#5F9415]">
                From diagnosis to repair
              </p>

              <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Every laptop has a problem.
                <span className="block text-[#5F9415]">
                  Let&apos;s find the solution.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl leading-8 text-[#262626]">
                Looking for laptop repair in Chennai? Our service process
                starts with understanding your laptop problem, assessing the
                device, discussing suitable repair options and checking the
                system after the agreed work is completed. Repair time and
                availability depend on the device, diagnosis and parts
                required.
              </p>
            </div>
          </div>

          {/* EXISTING ANIMATED REPAIR TRACK: PRESERVED */}
          <div className="mt-12">
            <RepairProcessTrack />
          </div>

          {/* ORIGINAL FOUR REPAIR STEP CARDS */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {repairSteps.map((step) => (
              <article
                key={step.number}
                className="group rounded-3xl border border-[#E3E5E3] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#80C41C] hover:shadow-[0_22px_55px_rgba(38,38,38,0.12)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F8E9] text-sm font-extrabold text-[#5F9415] transition group-hover:bg-[#80C41C] group-hover:text-[#171717]">
                  {step.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#858585]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          {/* ORIGINAL SERVICE CARDS */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5F9415]">
                  Laptop Repair Services
                </p>

                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  Help for everyday laptop problems
                </h2>
              </div>

              <Link
                href="/services"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#80C41C] px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:-translate-y-1 hover:bg-[#5F9415] hover:text-white"
              >
                Explore all services <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <Link
                  key={service.title}
                  href="/services"
                  className="group rounded-2xl border border-[#E3E5E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#80C41C] hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    {serviceIcons[index]}

                    <span className="text-xs font-bold text-[#858585]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-bold leading-6">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#858585]">
                    {service.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING ANIMATED LAPTOP SHOWCASE Ã¢â‚¬â€ PRESERVED */}
      <AnimatedLaptopShowcase />

      {/* OMR AND ECR LOCATIONS */}
      <section
        id="locations"
        className="scroll-mt-20 bg-[#F4F5F4] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#5F9415]">
            Serving Chennai
          </p>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Laptop Service in OMR &amp; ECR
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#262626]">
            Looking for laptop service in OMR, Thoraipakkam, ECR or
            Neelankarai? Explore our branch information to find the relevant
            iFlow Systems service location and contact details. Service
            arrangements depend on your location and requirements.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            <Link
              href="/omr"
              className="group rounded-3xl border border-[#E3E5E3] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#80C41C] hover:shadow-xl sm:p-9"
            >
              <span className="text-xs font-extrabold tracking-[0.2em] text-[#5F9415]">
                OMR BRANCH
              </span>

              <h3 className="mt-4 text-2xl font-extrabold">Thoraipakkam</h3>

              <p className="mt-3 leading-7 text-[#858585]">
                Explore laptop repair and service options around OMR and
                Thoraipakkam, Chennai.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 font-bold text-[#5F9415] transition group-hover:gap-4">
                Explore OMR <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/ecr"
              className="group rounded-3xl border border-[#E3E5E3] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#80C41C] hover:shadow-xl sm:p-9"
            >
              <span className="text-xs font-extrabold tracking-[0.2em] text-[#5F9415]">
                ECR BRANCH
              </span>

              <h3 className="mt-4 text-2xl font-extrabold">Neelankarai</h3>

              <p className="mt-3 leading-7 text-[#858585]">
                Find laptop service location information for ECR and
                Neelankarai, Chennai.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 font-bold text-[#5F9415] transition group-hover:gap-4">
                Explore ECR <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* FINAL CALL TO ACTION */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-3xl bg-[#262626] p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div>
              <h3 className="text-2xl font-extrabold">
                Need help with your laptop?
              </h3>

              <p className="mt-2 leading-7 text-[#E3E5E3]">
                Contact Us Systems to discuss your laptop service needs.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/book-service"
                className="rounded-full bg-[#80C41C] px-6 py-3.5 text-sm font-bold text-[#171717] transition hover:bg-[#5F9415] hover:text-white"
              >
                Book a Service ?
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
