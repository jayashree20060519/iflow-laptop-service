
"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedLaptopShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const brokenScreenRef = useRef<HTMLDivElement>(null);
  const fixedScreenRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const repairTextRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const laptop = laptopRef.current;
    const broken = brokenScreenRef.current;
    const fixed = fixedScreenRef.current;
    const error = errorRef.current;
    const tools = toolsRef.current;
    const repairText = repairTextRef.current;
    const success = successRef.current;
    const cta = ctaRef.current;
    const heading = headingRef.current;

    if (
      !section ||
      !laptop ||
      !broken ||
      !fixed ||
      !error ||
      !tools ||
      !repairText ||
      !success ||
      !cta ||
      !heading
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(laptop, { y: 70, scale: 0.86, rotateX: 8 });
      gsap.set(fixed, { opacity: 0 });
      gsap.set(tools, { opacity: 0, scale: 0.65, rotate: -20 });
      gsap.set(repairText, { opacity: 0, y: 15 });
      gsap.set(success, { opacity: 0, scale: 0.5 });
      gsap.set(cta, { opacity: 0, y: 30 });
      gsap.set(error, { opacity: 1 });
      gsap.set(heading, { opacity: 1, y: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1100",
          scrub: 0.4,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(laptop, {
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 1,
          ease: "power2.out",
        })
        .to(
          error,
          {
            opacity: 0.35,
            repeat: 3,
            yoyo: true,
            duration: 0.12,
          },
          0.35,
        )
        .to(
          repairText,
          { opacity: 1, y: 0, duration: 0.5 },
          1,
        )
        .to(
          tools,
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
          },
          1.1,
        )
        .to(
          broken,
          { opacity: 0, scale: 0.92, duration: 0.7 },
          1.8,
        )
        .to(
          fixed,
          { opacity: 1, scale: 1, duration: 0.8 },
          2,
        )
        .to(
          tools,
          { opacity: 0, y: 35, duration: 0.5 },
          2.1,
        )
        .to(
          repairText,
          { opacity: 0, y: -12, duration: 0.4 },
          2.3,
        )
        .to(
          success,
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: "back.out(1.8)",
          },
          2.5,
        )
        .to(
          cta,
          { opacity: 1, y: 0, duration: 0.65 },
          3,
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="laptop-showcase"
      className="relative isolate overflow-hidden bg-[#F5F9F5] text-[#17251D]"
    >
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-12 sm:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[42%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#BCE8C9]/50 blur-3xl sm:h-[34rem] sm:w-[34rem]" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/80 to-transparent" />
        </div>

        <div
          ref={headingRef}
          className="mb-6 max-w-3xl text-center sm:mb-8"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#278347] sm:text-sm">
            iFlow Systems | Chennai
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Common Laptop Issues?
            <span className="mt-1 block text-[#278347]">
              We Fix Them at Our Centre!
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#69766D] sm:text-base">
            From screen damage to technical faults, see how
            professional diagnosis and repair can bring your
            laptop back to life.
          </p>
        </div>

        <div className="relative flex w-full max-w-3xl flex-col items-center">
          <div
            ref={laptopRef}
            className="relative w-full max-w-[570px]"
            style={{ perspective: "1000px" }}
          >
            <div className="relative mx-auto aspect-[1.48/1] w-[84%] rounded-t-[14px] border-[5px] border-[#34423D] bg-[#1A2521] p-[5px] shadow-[0_25px_65px_rgba(19,48,31,0.2)] sm:rounded-t-[20px] sm:border-[8px] sm:p-[8px]">
              <div className="absolute left-1/2 top-[-5px] z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#73817A] sm:top-[-8px]" />

              <div className="relative h-full w-full overflow-hidden rounded-sm bg-[#101D22]">
                <div
                  ref={brokenScreenRef}
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#291A23] via-[#101820] to-[#391B26]"
                >
                  <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:22px_22px]" />

                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 500 330"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M250 120 L220 145 L240 166 L200 202 M220 145 L178 132 L155 102 M240 166 L276 151 L298 117 M200 202 L166 228 M276 151 L310 185 L344 193"
                      fill="none"
                      stroke="#FF6474"
                      strokeWidth="2"
                      opacity=".85"
                    />
                    <path
                      d="M250 120 L280 90 L270 62 M298 117 L330 93 L350 97 M310 185 L295 221"
                      fill="none"
                      stroke="#FF6474"
                      strokeWidth="1.5"
                      opacity=".6"
                    />
                  </svg>

                  <div
                    ref={errorRef}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-red-400/50 bg-red-500/15 text-3xl text-red-400 sm:h-20 sm:w-20 sm:text-5xl">
                      !
                    </div>
                    <p className="mt-3 text-xs font-black uppercase tracking-[0.2em] text-red-300 sm:text-sm">
                      System Error
                    </p>
                    <p className="mt-1 text-[10px] text-red-100/60 sm:text-xs">
                      Display fault detected
                    </p>
                  </div>
                  <div className="absolute inset-x-0 top-[30%] h-px animate-pulse bg-red-400/70" />
                  <div className="absolute inset-x-0 top-[70%] h-px bg-red-400/30" />
                </div>

                <div
                  ref={fixedScreenRef}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0B3024] via-[#126B45] to-[#24A66A]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(151,255,194,0.35),transparent_60%)]" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-white/10 text-4xl text-white shadow-[0_0_45px_rgba(135,255,180,.6)] sm:h-24 sm:w-24 sm:text-6xl">
                    <Check size={48} strokeWidth={2.5} className="text-white" aria-hidden="true" />
                  </div>
                  <p className="relative mt-4 text-sm font-black text-white sm:text-xl">
                    System Restored
                  </p>
                  <p className="relative mt-1 text-[10px] text-white/75 sm:text-xs">
                    All checks complete
                  </p>
                </div>
              </div>
            </div>

            <div className="relative -mt-px h-[15px] w-full rounded-b-[45%] border-x border-b border-[#9CAAA2] bg-gradient-to-b from-[#D9E1DC] via-[#AEBBB3] to-[#E7ECE8] shadow-[0_15px_22px_rgba(19,48,31,0.14)] sm:h-[22px]">
              <div className="absolute left-1/2 top-0 h-[3px] w-[18%] -translate-x-1/2 rounded-b-md bg-[#84948A]" />
            </div>

            <div className="pointer-events-none absolute -right-1 top-[13%] sm:-right-4">
              <div
                ref={toolsRef}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/80 bg-white/90 p-2.5 shadow-xl backdrop-blur sm:gap-3 sm:p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E5F5E9] text-[#278347] sm:h-12 sm:w-12">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M14 6a5 5 0 0 0-6.7 6.7L3 17l4 4 4.3-4.3A5 5 0 0 0 18 10l-3 3-4-4 3-3Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E5F5E9] text-[#278347] sm:h-12 sm:w-12">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M3 8h18M8 4v4" />
                  </svg>
                </div>
                <span className="text-[9px] font-bold text-[#278347] sm:text-[10px]">
                  REPAIR
                </span>
              </div>
            </div>
          </div>

          <p
            ref={repairTextRef}
            className="mt-6 text-center text-sm font-semibold text-[#526459] sm:text-base"
          >
            Diagnosing the issue. Repairing with care.
          </p>

          <div
            ref={successRef}
            className="mt-5 flex items-center gap-3 rounded-full border border-[#B9E5C6] bg-white px-5 py-3 shadow-lg shadow-green-900/5 sm:px-7"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#278347] text-lg font-bold text-white">
              <Check size={18} strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="text-sm font-extrabold text-[#176D38] sm:text-base">
              100% Fixed &amp; Tested!
            </span>
          </div>

          <div
            ref={ctaRef}
            className="mt-5 text-center"
          >
            <p className="mb-4 text-sm leading-6 text-[#69766D]">
              Visit our centre for professional laptop diagnosis
              and repair assistance.
            </p>
            <Link
              href="/book-service"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#278347] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-0.5 hover:bg-[#1F6F3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#278347] focus-visible:ring-offset-2 sm:px-8"
            >
              Walk-In to Our Centre Today for Free Diagnosis
              <span aria-hidden="true">â†’</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
