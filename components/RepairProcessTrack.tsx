
"use client";

import { useEffect, useRef, useState } from "react";

export default function RepairProcessTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const element = trackRef.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const start = viewportHeight * 0.85;
        const end = viewportHeight * 0.25;
        const distance = rect.height + start - end;
        const travelled = start - rect.top;

        setProgress(
          Math.max(0, Math.min(1, travelled / Math.max(distance, 1)))
        );
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const steps = [
    { number: "01", label: "Diagnosis" },
    { number: "02", label: "Repair Plan" },
    { number: "03", label: "Repair & Testing" },
    { number: "04", label: "Ready for Collection" },
  ];

  return (
    <div
      ref={trackRef}
      className="relative mx-auto mb-8 mt-12 max-w-6xl px-2 sm:mb-10"
      aria-label="Decorative animated repair process path"
    >
      {/* DESKTOP TRACK */}
      <div className="relative hidden h-24 sm:block">
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="repairTrackGradient">
              <stop offset="0%" stopColor="#278347" />
              <stop offset="55%" stopColor="#3B82C4" />
              <stop offset="100%" stopColor="#278347" />
            </linearGradient>
          </defs>

          <path
            d="M 20 50 C 100 50, 140 20, 250 50 S 400 80, 500 50 S 650 20, 750 50 S 900 80, 980 50"
            fill="none"
            stroke="#D8E5D9"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M 20 50 C 100 50, 140 20, 250 50 S 400 80, 500 50 S 650 20, 750 50 S 900 80, 980 50"
            fill="none"
            stroke="url(#repairTrackGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="1000"
            strokeDasharray="1000"
            strokeDashoffset={1000 - progress * 1000}
          />

          {[20, 340, 660, 980].map((x, index) => (
            <g key={steps[index].number}>
              <circle
                cx={x}
                cy={index % 2 === 0 ? 50 : 50}
                r="13"
                fill={progress >= index / 3 ? "#278347" : "#FFFFFF"}
                stroke={progress >= index / 3 ? "#278347" : "#B8CBB9"}
                strokeWidth="3"
              />
              <circle
                cx={x}
                cy="50"
                r="4"
                fill={progress >= index / 3 ? "#FFFFFF" : "#B8CBB9"}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* MOBILE TRACK */}
      <div className="relative ml-5 h-12 sm:hidden">
        <svg
          viewBox="0 0 40 48"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 20 0 C 4 12, 36 20, 20 32 S 12 42, 20 48"
            fill="none"
            stroke="#D8E5D9"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 20 0 C 4 12, 36 20, 20 32 S 12 42, 20 48"
            fill="none"
            stroke="#278347"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - progress * 100}
          />
        </svg>
      </div>

      {/* STEP LABELS */}
      <div className="hidden grid-cols-4 gap-4 text-center sm:grid">
        {steps.map((step, index) => (
          <div key={step.number}>
            <span
              className={`text-xs font-extrabold tracking-[0.16em] transition-colors duration-300 ${
                progress >= index / 3
                  ? "text-[#278347]"
                  : "text-[#A2ACA3]"
              }`}
            >
              {step.number}
            </span>
            <p className="mt-1 text-sm font-bold text-[#59675D]">
              {step.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
