"use client";

import { ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/valtor";

export default function ProcessAndMetrics() {
  return (
    <div className="cv-auto bg-white text-[#0D0E10]">
      {/* =================================================================
          1. CRISP WHITE PROCESS SECTION (Matches ELIOS Split + Aerial Yard)
         ================================================================= */}
      <section
        id="process"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Title + 4 Hairline Steps */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-black/45">
              <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
              OPERATIONAL FLOW
            </span>

            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0D0E10]">
              A simple process.
              <br />
              Every step covered.
            </h2>

            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-black/60">
              One operations desk coordinates booking, container equipment,
              customs clearance, and final-mile delivery so nothing slips
              between handoffs.
            </p>

            <a
              href="#quote"
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-[3px] bg-[#0D0E10] px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#E3C13B] hover:text-[#0D0E10]"
            >
              <span>Book a Shipment</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* 4 Numbered Hairline Steps */}
            <ol className="mt-10 divide-y divide-black/10 border-y border-black/10">
              {PROCESS_STEPS.map((item) => (
                <li key={item.step} className="grid grid-cols-12 gap-3 py-5">
                  <span className="col-span-2 font-mono text-[12px] font-semibold text-[#B9961E]">
                    {item.step}
                  </span>
                  <div className="col-span-10">
                    <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0D0E10]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-black/60">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Dramatic Vertical Aerial Container Yard */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#17191D]">
              <img
                src="/images/aerial-yard.jpg"
                alt="Top-down drone view of VALTOR intermodal container yard and white carrier truck"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />

              {/* Bottom Telemetry Bar */}
              <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 divide-x divide-white/15 border border-white/15 bg-[#0D0E10]/88 sm:inset-x-6 sm:bottom-6">
                <div className="p-4 sm:p-5">
                  <p className="font-mono text-[22px] font-medium leading-none text-white sm:text-[26px]">
                    98.6<span className="text-[#E3C13B]">%</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/65">
                    Schedule Reliability
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="font-mono text-[22px] font-medium leading-none text-white sm:text-[26px]">
                    24<span className="text-[#E3C13B]">/</span>7
                  </p>
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/65">
                    Port Ops Desk
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. METRICS BENTO + TOP-DOWN CONTAINER VESSEL CUTOUT
         ================================================================= */}
      <section className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-black/45">
                  <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
                  PROVEN PERFORMANCE
                </span>
                <h2 className="mt-4 text-[clamp(1.85rem,3.3vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0D0E10]">
                  Reliable logistics built around your business.
                </h2>
              </div>

              <div className="mt-10 lg:mt-16">
                <p className="max-w-sm text-[13.5px] leading-relaxed text-black/60">
                  Backed by direct maritime alliances and licensed port
                  operations across Jakarta, Balikpapan, Surabaya, and
                  Singapore, we turn volatile freight lanes into predictable
                  supply chains.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#console"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-[3px] bg-[#0D0E10] px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#E3C13B] hover:text-[#0D0E10]"
                  >
                    <span>Calculate Freight</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#capabilities"
                    className="inline-flex min-h-[42px] items-center rounded-[3px] border border-black/15 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10] transition-colors hover:border-black"
                  >
                    Our Network
                  </a>
                </div>
              </div>
            </div>

            {/* Right Top-Down Container Vessel + Overlapping Obsidian / Bone / Ochre Blocks */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden bg-white">
                <img
                  src="/images/ship-topdown.jpg"
                  alt="Top-down container ship loaded with matte-black, slate, and ochre containers"
                  loading="lazy"
                  decoding="async"
                  className="w-full object-contain"
                />

                {/* Overlapping Architectural Metric Blocks (Signature ELIOS Visual!) */}
                <div className="mt-4 grid grid-cols-3 gap-2 sm:-mt-14 sm:px-4 md:-mt-20 md:gap-4">
                  {/* Obsidian Black Block */}
                  <div className="relative z-10 bg-[#0D0E10] p-4 text-white shadow-[0_20px_44px_-16px_rgba(0,0,0,0.4)] sm:p-6">
                    <p className="font-mono text-[clamp(1.4rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">
                      98<span className="text-[#E3C13B]">%</span>
                    </p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 sm:text-[10px]">
                      On-Time Arrival Rate
                    </p>
                  </div>

                  {/* Architectural Bone Block */}
                  <div className="relative z-10 bg-[#F4F4F1] p-4 text-[#0D0E10] shadow-[0_16px_38px_-16px_rgba(0,0,0,0.16)] sm:translate-y-4 sm:p-6">
                    <p className="font-mono text-[clamp(1.4rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">
                      140<span className="text-[#B9961E]">+</span>
                    </p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-black/55 sm:text-[10px]">
                      Global Port Hubs
                    </p>
                  </div>

                  {/* Industrial Ochre Gold Block */}
                  <div className="relative z-10 bg-[#E3C13B] p-4 text-[#0D0E10] shadow-[0_20px_44px_-16px_rgba(227,193,59,0.45)] sm:-translate-y-2 sm:p-6">
                    <p className="font-mono text-[clamp(1.4rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">
                      99.4<span className="text-black/60">%</span>
                    </p>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-black/75 sm:text-[10px]">
                      Damage-Free Cargo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
