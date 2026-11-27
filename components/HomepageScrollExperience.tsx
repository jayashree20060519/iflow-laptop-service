
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HomepageScrollExperience() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = document.getElementById("laptop-experience");
    if (!element) return;

    let frame = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();

        const distance = Math.max(
          1,
          element.offsetHeight - window.innerHeight,
        );

        const scrolled = Math.min(
          distance,
          Math.max(0, -rect.top),
        );

        setProgress(scrolled / distance);
      });
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const activeStep =
    progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;

  return (
    <section
      id="laptop-experience"
      className="relative h-[190vh] bg-[#FFFFFF]"
    >
      <div className="sticky top-0 flex h-screen min-h-[620px] flex-col justify-center overflow-hidden px-5 py-8 sm:px-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 top-16 h-80 w-80 rounded-full bg-[#F0F8E9]/70 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#F4F5F4] blur-3xl" />
          <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(#E3E5E3_1px,transparent_1px)] [background-size:28px_28px]" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-2 lg:grid-cols-[0.85fr_1.15fr] lg:gap-5">

          {/* HERO TEXT */}
          <div className="relative z-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E3E5E3] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#5F9415] backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#80C41C]" />
              iFlow Systems · Chennai
            </div>

            <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-5xl lg:text-7xl">
              Expert Laptop
              <span className="block">Repair &amp; Service</span>
              <span className="block text-[#80C41C]">
                in Chennai.
              </span>
            </h1>
          </div>

          {/* HOMEPAGE LAPTOP IMAGE */}
          <div className="laptop-stage relative mx-auto h-[300px] w-full max-w-[640px] sm:h-[440px] lg:h-[520px]">
            <div className="stage-glow absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0F8E9] blur-3xl sm:h-96 sm:w-96" />

            <div className="absolute left-1/2 top-[82%] h-16 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[#E3E5E3]/70 blur-2xl sm:h-24" />

            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src="/homepage.png"
                alt="iFLOW Systems Laptop"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain drop-shadow-[0_28px_24px_rgba(23,23,23,0.20)]"
              />
            </div>

            <div className="absolute bottom-0 left-1/2 z-30 w-max max-w-[95%] -translate-x-1/2 rounded-2xl border border-[#E3E5E3] bg-white/90 px-4 py-3 text-center shadow-xl backdrop-blur-xl sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5F9415]">
                {activeStep === 0
                  ? "Discover"
                  : activeStep === 1
                    ? "Expert Care"
                    : "Complete Support"}
              </p>

              <p className="mt-1 text-sm font-extrabold text-[#171717]">
                {activeStep === 0
                  ? "Technology deserves expert care."
                  : activeStep === 1
                    ? "Diagnose. Repair. Test."
                    : "Support your technology."}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
