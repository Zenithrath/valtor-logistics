"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { FREIGHT_SERVICES, type FreightService } from "@/data/valtor";

export default function ServicesSection({
  onSelectMode,
}: {
  onSelectMode: (mode: FreightService["modeKey"]) => void;
}) {
  return (
    <section id="services" className="cv-auto bg-[#0D0E10] text-white">
      {/* Dark Executive Thesis Header (Exact ELIOS Cadence) */}
      <div className="mx-auto max-w-7xl border-b border-white/10 px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">
              <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
              CORE FREIGHT NETWORK
            </span>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-[clamp(1.45rem,2.9vw,2.35rem)] font-normal leading-[1.24] tracking-[-0.025em] text-white">
              Whether you are moving bulk containers across the archipelago or
              coordinating intercontinental vessels, our freight infrastructure
              ensures every shipment is executed with precision and clarity.
            </h2>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#quote"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[3px] bg-[#E3C13B] px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10] transition-colors hover:bg-[#f0cf4d]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#console"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[3px] border border-white/20 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white"
              >
                <span>Estimate Freight Rate</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Stacked Full-Width Split Freight Service Rows */}
      <div className="mx-auto max-w-7xl space-y-5 px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        {FREIGHT_SERVICES.map((service) => (
          <article
            key={service.code}
            className="grid grid-cols-1 overflow-hidden border border-white/10 bg-[#17191D] lg:grid-cols-12"
          >
            {/* Left Photo Column (5 cols) */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#111316] lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-baseline justify-between gap-2">
                <span className="font-mono text-[18px] font-semibold tracking-tight text-white sm:text-[20px]">
                  {service.photoMetric}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                  {service.photoMetricLabel}
                </span>
              </div>
            </div>

            {/* Right Charcoal Specification Panel (7 cols) */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="h-2 w-2 bg-[#E3C13B]" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45">
                    {service.code}
                  </span>
                </div>

                <h3 className="mt-6 text-[1.55rem] font-medium tracking-[-0.025em] text-white sm:text-[1.85rem]">
                  {service.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-white/65 sm:text-[14px]">
                  {service.subtitle}
                </p>

                {/* 3 Hairline Capability Specs */}
                <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                  {service.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2 text-[12px] leading-snug text-white/80"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E3C13B]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectMode(service.modeKey)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[3px] bg-[#E3C13B] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10] transition-colors hover:bg-[#f0cf4d]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
