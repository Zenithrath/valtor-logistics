"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import ValtorMark from "./ValtorMark";

const TESTIMONIALS = [
  {
    quote:
      "VALTOR cut our Surabaya-to-Balikpapan equipment transit delays to zero. Every container gate-in, vessel manifest, and customs clearance arrives ahead of schedule without us chasing brokers.",
    name: "Hendra Kusuma",
    role: "VP of Supply Chain · Kaltim Industrial Mining Group",
    stat: "420+ TEU / Year",
  },
  {
    quote:
      "Their weekly Singapore feeder allocation protected our export commitments during peak Q4 congestion. Transparent all-in pricing and an operations desk that answers in minutes.",
    name: "Nadia Hartono",
    role: "Head of Export Operations · Nusantara Polymer Works",
    stat: "99.6% On-Time",
  },
];

export default function QuoteAndFooter({
  prefilledCargo,
}: {
  prefilledCargo: string;
}) {
  const [activeReview, setActiveReview] = useState(0);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [cargoDetails, setCargoDetails] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  useEffect(() => {
    if (prefilledCargo) setCargoDetails(prefilledCargo);
  }, [prefilledCargo]);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    const refNo = `VLR-Q-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(refNo);
  };

  const review = TESTIMONIALS[activeReview];

  return (
    <>
      {/* =================================================================
          1. CRISP WHITE EXECUTIVE CLIENT PROOF
         ================================================================= */}
      <section className="cv-auto bg-white text-[#0D0E10]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-black/45">
                <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
                ENTERPRISE PARTNERS
              </span>
              <h2 className="mt-3 text-[clamp(1.65rem,2.8vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#0D0E10]">
                Trusted by businesses that keep moving.
              </h2>

              <div className="mt-6 flex items-center gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setActiveReview(i)}
                    className={`h-1.5 cursor-pointer transition-all ${
                      i === activeReview
                        ? "w-10 bg-[#0D0E10]"
                        : "w-4 bg-black/20 hover:bg-black/40"
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="border border-black/10 bg-[#F4F4F1] p-6 sm:p-10 lg:col-span-8">
              <p className="text-[1.15rem] font-normal leading-[1.55] tracking-[-0.015em] text-[#0D0E10] sm:text-[1.35rem]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                <div>
                  <p className="text-[14px] font-semibold text-[#0D0E10]">
                    {review.name}
                  </p>
                  <p className="text-[12px] text-black/55">{review.role}</p>
                </div>
                <span className="bg-[#0D0E10] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E3C13B]">
                  {review.stat}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. FULL-BLEED GOLDEN-HOUR PORT QUOTE SECTION (Matches ELIOS)
         ================================================================= */}
      <section
        id="quote"
        className="cv-auto relative overflow-hidden bg-[#0D0E10] text-white"
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/port-sunset.jpg"
            alt="Golden hour aerial view of international container terminal"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0E10]/88 via-[#0D0E10]/62 to-[#0D0E10]/82"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Callout */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E3C13B]">
                <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
                DIRECT DISPATCH DESK
              </span>
              <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white">
                Let&apos;s keep your
                <br />
                business moving.
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/75">
                Share your route, container volume, or urgent air uplift
                requirements. Our freight planners respond with binding rates
                and vessel options within 2 hours.
              </p>

              <div className="mt-8 grid max-w-sm grid-cols-2 gap-4 border-t border-white/15 pt-6 font-mono text-[11px]">
                <div>
                  <p className="uppercase tracking-[0.14em] text-white/45">
                    24/7 Ops Hotline
                  </p>
                  <p className="mt-1 text-white">+62 21 5098 4410</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.14em] text-white/45">
                    Freight Desk
                  </p>
                  <p className="mt-1 text-white">ops@valtorfreight.com</p>
                </div>
              </div>
            </div>

            {/* Right Dark Frosted Glass Quote Card */}
            <div className="lg:col-span-6">
              <div className="border border-white/18 bg-[#0D0E10]/90 p-6 sm:p-8">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E3C13B]">
                  REQUEST A FREIGHT QUOTE
                </p>

                {submittedRef ? (
                  <div className="py-8">
                    <CheckCircle2 className="h-10 w-10 text-[#E3C13B]" />
                    <h3 className="mt-4 text-[20px] font-medium text-white">
                      Quote Inquiry Logged
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">
                      Reference{" "}
                      <span className="font-mono font-semibold text-[#E3C13B]">
                        {submittedRef}
                      </span>{" "}
                      has been routed to our corridor planners for{" "}
                      <strong className="text-white">{company}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef("");
                        setCompany("");
                        setEmail("");
                        setCargoDetails("");
                      }}
                      className="mt-6 cursor-pointer border border-white/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:border-[#E3C13B] hover:text-[#E3C13B]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="q-company"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55"
                      >
                        Company / Name *
                      </label>
                      <input
                        id="q-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="PT Nusantara Industri"
                        className="mt-1.5 h-11 w-full border border-white/18 bg-black/45 px-3.5 text-[13.5px] text-white placeholder:text-white/35 focus:border-[#E3C13B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-email"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55"
                      >
                        Work Email *
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="logistics@company.com"
                        className="mt-1.5 h-11 w-full border border-white/18 bg-black/45 px-3.5 text-[13.5px] text-white placeholder:text-white/35 focus:border-[#E3C13B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-cargo"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/55"
                      >
                        Route, Container Size &amp; Cargo Notes
                      </label>
                      <textarea
                        id="q-cargo"
                        rows={3}
                        value={cargoDetails}
                        onChange={(e) => setCargoDetails(e.target.value)}
                        placeholder="e.g. 2x 40ft HC · Surabaya to Balikpapan · Heavy machinery"
                        className="mt-1.5 w-full resize-none border border-white/18 bg-black/45 p-3.5 text-[13.5px] text-white placeholder:text-white/35 focus:border-[#E3C13B] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[#E3C13B] text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10] transition-colors hover:bg-[#f0cf4d]"
                    >
                      <span>Submit Quote Request</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. MONUMENTAL OBSIDIAN FOOTER + GIANT VALTOR WORDMARK
         ================================================================= */}
      <footer className="border-t border-white/10 bg-[#0D0E10] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2.5">
                <ValtorMark className="h-5 w-5" />
                <span className="text-[15px] font-semibold tracking-[0.22em]">
                  VALTOR
                </span>
              </div>
              <p className="mt-4 max-w-xs text-[1.15rem] font-normal leading-snug text-white">
                Reliable maritime &amp; freight logistics, delivered with
                clarity.
              </p>
              <a
                href="#quote"
                className="mt-5 inline-flex items-center gap-2 border border-white/20 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-[#E3C13B] hover:text-[#E3C13B]"
              >
                <span>Speak With Ops Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E3C13B]">
                  Services
                </p>
                <ul className="mt-3.5 space-y-2 text-[13px] text-white/65">
                  <li>
                    <a href="#services" className="hover:text-white">
                      Ocean Freight
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white">
                      Intermodal Road
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white">
                      Air Cargo Express
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white">
                      Bonded Warehousing
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E3C13B]">
                  Port Hubs
                </p>
                <ul className="mt-3.5 space-y-2 text-[13px] text-white/65">
                  <li>Tanjung Priok · Jakarta</li>
                  <li>Kariangau · Balikpapan</li>
                  <li>Tanjung Perak · Surabaya</li>
                  <li>Pasir Panjang · Singapore</li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E3C13B]">
                  Dispatch
                </p>
                <ul className="mt-3.5 space-y-2 font-mono text-[12px] text-white/65">
                  <li>ops@valtorfreight.com</li>
                  <li>+62 21 5098 4410</li>
                  <li>ISO 9001 · AEO Certified</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Giant Signature Brand Wordmark (Exact ELIOS Footer Authority) */}
          <div className="pt-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <p
                aria-hidden="true"
                className="select-none text-[clamp(3.6rem,15vw,10.5rem)] font-medium leading-[0.84] tracking-[-0.04em] text-white"
              >
                VALTOR
              </p>
              <p className="pb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                © 2026 VALTOR Maritime Logistics
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
