"use client";

import { ArrowUpRight, RotateCcw } from "lucide-react";

export default function HeroSection({
  onReplayIntro,
}: {
  onReplayIntro: () => void;
}) {
  return (
    <section
      id="hero"
      aria-label="VALTOR Global Maritime and Freight Logistics"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0D0E10] pt-24 text-white"
    >
      {/* Full-Bleed Commercial VALTOR Carrier Photo */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-valtor.jpg"
          alt="VALTOR matte-black intermodal shipping container truck on coastal highway"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[58%_52%] sm:object-center"
        />
        {/* Clean Editorial Top & Bottom Scrims — Leaves Center VALTOR Container Crystal Clear */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#0D0E10]/70 via-[#0D0E10]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#0D0E10] via-[#0D0E10]/68 to-transparent"
        />
      </div>

      {/* Upper-Left Headline (Matches ELIOS Editorial Placement) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-4 sm:px-8 sm:pt-8 lg:px-10">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#E3C13B]">
          MARITIME · INTERMODAL · GLOBAL CARGO
        </p>
        <h1 className="animate-rise mt-3 max-w-2xl text-[clamp(2rem,4.6vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
          Flexible freight logistics,
          <br />
          built around your operations.
        </h1>
      </div>

      {/* Bottom Stage: Left Subcopy + CTA · Right Frosted Telemetry Card */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-9 pt-16 sm:px-8 sm:pb-12 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-md">
            <p className="text-[13.5px] leading-relaxed text-white/82 sm:text-[14.5px]">
              From deep-water container vessels to bonded port drayage, VALTOR
              moves industrial cargo across 140+ port corridors with fixed space
              and clear telemetry.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#quote"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] bg-[#E3C13B] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0D0E10] transition-colors hover:bg-[#f0cf4d]"
              >
                <span>Request Freight Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#console"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-white/25 bg-[#0D0E10]/75 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#E3C13B] hover:text-[#E3C13B]"
              >
                <span>Track Container</span>
              </a>
            </div>
          </div>

          {/* Right Frosted Dark-Glass Metric Strip */}
          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="grid w-full grid-cols-2 divide-x divide-white/12 border border-white/15 bg-[#0D0E10]/88 sm:w-auto">
              <div className="px-5 py-4 sm:px-6">
                <p className="font-mono text-[24px] font-medium leading-none tracking-[-0.03em] text-white sm:text-[28px]">
                  99.4<span className="text-[#E3C13B]">%</span>
                </p>
                <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/55">
                  On-Time Berth
                </p>
              </div>
              <div className="px-5 py-4 sm:px-6">
                <p className="font-mono text-[24px] font-medium leading-none tracking-[-0.03em] text-white sm:text-[28px]">
                  140<span className="text-[#E3C13B]">+</span>
                </p>
                <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/55">
                  Port Corridors
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-[#E3C13B]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay Title Sweep</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
