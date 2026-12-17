"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Container,
  PackageSearch,
  Search,
  Ship,
} from "lucide-react";
import {
  CAPABILITY_BLOCKS,
  CORRIDOR_RATES,
  SAMPLE_TRACKING,
  type FreightService,
} from "@/data/valtor";

type ConsoleTab = "track" | "rate";
type CargoType = "fcl20" | "fcl40" | "lcl" | "air";

export default function CapabilitiesAndConsole({
  initialMode,
  onSendEstimateToQuote,
}: {
  initialMode: FreightService["modeKey"];
  onSendEstimateToQuote: (summary: string) => void;
}) {
  const [tab, setTab] = useState<ConsoleTab>("track");
  const [query, setQuery] = useState("VLR-8841-JKT");
  const [activeCode, setActiveCode] = useState("VLR-8841-JKT");
  const [trackError, setTrackError] = useState("");

  // Rate calculator state
  const [corridorId, setCorridorId] = useState(CORRIDOR_RATES[0].id);
  const [cargoType, setCargoType] = useState<CargoType>(
    initialMode === "air" ? "air" : "fcl20"
  );
  const [quantity, setQuantity] = useState(1);

  const shipment = SAMPLE_TRACKING[activeCode];
  const corridor =
    CORRIDOR_RATES.find((c) => c.id === corridorId) ?? CORRIDOR_RATES[0];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (SAMPLE_TRACKING[cleaned]) {
      setActiveCode(cleaned);
      setTrackError("");
    } else {
      setTrackError(
        "Reference not found. Try sample codes: VLR-8841-JKT, VLR-4410-BPN, or VLR-9023-RTM."
      );
    }
  };

  const estimatedTotal = useMemo(() => {
    const qty = Math.max(1, quantity);
    switch (cargoType) {
      case "fcl20":
        return corridor.fcl20Usd * qty;
      case "fcl40":
        return corridor.fcl40Usd * qty;
      case "lcl":
        return corridor.lclPerCbmUsd * qty;
      case "air":
        return Math.round(corridor.airPerKgUsd * Math.max(25, qty));
    }
  }, [cargoType, corridor, quantity]);

  const cargoUnitLabel =
    cargoType === "fcl20"
      ? "Containers (20ft GP)"
      : cargoType === "fcl40"
        ? "Containers (40ft HC)"
        : cargoType === "lcl"
          ? "Volume (CBM)"
          : "Chargeable Weight (kg)";

  return (
    <section
      id="capabilities"
      className="cv-auto bg-[#0D0E10] text-white"
    >
      {/* =================================================================
          1. DARK OBSIDIAN 2x2 CAPABILITY CHECKERBOARD
         ================================================================= */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">
              <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
              INFRASTRUCTURE
            </span>
            <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
              Built for reliable logistics.
            </h2>
          </div>
          <p className="text-[13.5px] leading-relaxed text-white/60 md:col-span-5 md:text-right">
            Every terminal, chassis, and customs desk operates under unified
            service-level agreements.
          </p>
        </div>

        {/* 2x2 Checkerboard Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CAPABILITY_BLOCKS.map((item) => (
            <div
              key={item.tag}
              className="grid grid-cols-1 overflow-hidden border border-white/10 bg-[#17191D] sm:grid-cols-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#111316] sm:aspect-auto sm:min-h-[240px]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E3C13B]">
                  {item.tag}
                </span>
                <div className="mt-6">
                  <h3 className="text-[17px] font-medium leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =================================================================
          2. LIVE CONTAINER TRACKING & FREIGHT RATE ESTIMATOR CONSOLE
         ================================================================= */}
      <div
        id="console"
        className="border-t border-white/10 bg-[#121418] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">
                <span className="h-1.5 w-1.5 bg-[#E3C13B]" />
                OPERATIONS CONSOLE
              </span>
              <h2 className="mt-3 text-[clamp(1.65rem,3vw,2.35rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white">
                Track cargo or estimate corridor rates.
              </h2>
            </div>

            {/* Clean Architectural Tab Switcher */}
            <div
              role="tablist"
              aria-label="VALTOR Operations Tools"
              className="inline-grid grid-cols-2 border border-white/15 bg-[#0D0E10] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === "track"}
                onClick={() => setTab("track")}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  tab === "track"
                    ? "bg-[#E3C13B] text-[#0D0E10]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <PackageSearch className="h-3.5 w-3.5" />
                <span>Track Cargo</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "rate"}
                onClick={() => setTab("rate")}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  tab === "rate"
                    ? "bg-[#E3C13B] text-[#0D0E10]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <Calculator className="h-3.5 w-3.5" />
                <span>Rate Estimator</span>
              </button>
            </div>
          </div>

          {/* TAB 1: LIVE CONTAINER TRACKING */}
          {tab === "track" ? (
            <div className="mt-8 border border-white/12 bg-[#17191D] p-5 sm:p-8">
              <form
                onSubmit={handleTrackSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter B/L or Container Reference (e.g. VLR-8841-JKT)"
                    className="h-12 w-full border border-white/15 bg-[#0D0E10] pl-10 pr-4 font-mono text-[13px] text-white placeholder:text-white/35 focus:border-[#E3C13B] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-12 shrink-0 cursor-pointer bg-[#E3C13B] px-6 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10] transition-colors hover:bg-[#f0cf4d]"
                >
                  Locate Shipment
                </button>
              </form>

              {/* Clickable Sample Shipment Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-mono uppercase tracking-[0.12em] text-white/45">
                  Demo Refs:
                </span>
                {Object.keys(SAMPLE_TRACKING).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setQuery(code);
                      setActiveCode(code);
                      setTrackError("");
                    }}
                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      activeCode === code
                        ? "border-[#E3C13B] bg-[#E3C13B]/15 text-[#E3C13B]"
                        : "border-white/15 bg-[#0D0E10] text-white/65 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              {trackError && (
                <p className="mt-3 font-mono text-[12px] text-[#E3C13B]">
                  {trackError}
                </p>
              )}

              {/* Active Shipment Telemetry */}
              {shipment && (
                <div className="mt-7 border-t border-white/10 pt-7">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        Container / AWB
                      </p>
                      <p className="mt-1 font-mono text-[13.5px] font-semibold text-white">
                        {shipment.containerNo}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        Vessel / Carrier
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-white">
                        {shipment.vessel}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        Current Status
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#E3C13B]">
                        <Ship className="h-3.5 w-3.5" />
                        <span>{shipment.status}</span>
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        Estimated Arrival
                      </p>
                      <p className="mt-1 font-mono text-[13.5px] text-white">
                        {shipment.eta}
                      </p>
                    </div>
                  </div>

                  {/* Progress Track */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between font-mono text-[11px] text-white/70">
                      <span>{shipment.origin}</span>
                      <span>{shipment.destination}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-white/10">
                      <div
                        className="h-full bg-[#E3C13B] transition-all duration-500"
                        style={{ width: `${shipment.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Milestones */}
                  <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {shipment.milestones.map((m) => (
                      <li
                        key={m.event}
                        className={`border p-4 ${
                          m.completed
                            ? "border-white/15 bg-[#0D0E10]"
                            : "border-white/8 bg-[#0D0E10]/45 opacity-65"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] text-[#E3C13B]">
                            {m.date}
                          </span>
                          <CheckCircle2
                            className={`h-3.5 w-3.5 ${
                              m.completed ? "text-[#E3C13B]" : "text-white/25"
                            }`}
                          />
                        </div>
                        <p className="mt-2 text-[12.5px] font-semibold text-white">
                          {m.location}
                        </p>
                        <p className="mt-1 text-[12px] leading-snug text-white/60">
                          {m.event}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ) : (
            /* TAB 2: FREIGHT RATE & CONTAINER ESTIMATOR */
            <div className="mt-8 grid grid-cols-1 gap-6 border border-white/12 bg-[#17191D] p-5 sm:p-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <label
                    htmlFor="corridor-select"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55"
                  >
                    1. Trade Corridor
                  </label>
                  <select
                    id="corridor-select"
                    value={corridorId}
                    onChange={(e) => setCorridorId(e.target.value)}
                    className="mt-2 h-12 w-full border border-white/15 bg-[#0D0E10] px-4 text-[13.5px] text-white focus:border-[#E3C13B] focus:outline-none"
                  >
                    {CORRIDOR_RATES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.origin} → {c.destination}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55">
                    2. Equipment / Mode
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {(
                      [
                        ["fcl20", "20ft FCL"],
                        ["fcl40", "40ft HC"],
                        ["lcl", "LCL (CBM)"],
                        ["air", "Air Cargo"],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setCargoType(key);
                          setQuantity(key === "air" ? 100 : key === "lcl" ? 5 : 1);
                        }}
                        className={`h-11 cursor-pointer border font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                          cargoType === key
                            ? "border-[#E3C13B] bg-[#E3C13B] text-[#0D0E10]"
                            : "border-white/15 bg-[#0D0E10] text-white/75 hover:border-white/40"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cargo-qty"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55"
                  >
                    3. {cargoUnitLabel}
                  </label>
                  <input
                    id="cargo-qty"
                    type="number"
                    min={cargoType === "air" ? 25 : 1}
                    max={cargoType === "air" ? 25000 : 100}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="mt-2 h-12 w-full border border-white/15 bg-[#0D0E10] px-4 font-mono text-[14px] text-white focus:border-[#E3C13B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Live Estimate Output Card */}
              <div className="flex flex-col justify-between border border-white/12 bg-[#0D0E10] p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    <span>INDICATIVE FREIGHT RATE</span>
                    <Container className="h-4 w-4 text-[#E3C13B]" />
                  </div>
                  <p className="mt-4 font-mono text-[2.4rem] font-medium leading-none tracking-[-0.04em] text-[#E3C13B]">
                    ${estimatedTotal.toLocaleString("en-US")}
                    <span className="ml-1.5 text-[14px] text-white/50">USD</span>
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-white/60">
                    Approx. Rp {(estimatedTotal * 16200).toLocaleString("id-ID")}
                  </p>

                  <dl className="mt-6 space-y-2 border-t border-white/10 pt-4 text-[12.5px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/50">Corridor</dt>
                      <dd className="text-right font-medium text-white">
                        {corridor.origin} → {corridor.destination}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/50">Transit Window</dt>
                      <dd className="text-right font-mono text-white">
                        {corridor.transitDays}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/50">Included</dt>
                      <dd className="text-right text-white/85">
                        Port handling &amp; doc filing
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSendEstimateToQuote(
                      `${corridor.origin} -> ${corridor.destination} | ${cargoType.toUpperCase()} x ${quantity} (Est. $${estimatedTotal} USD)`
                    );
                    document
                      .getElementById("quote")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-[#E3C13B] px-5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10] transition-colors hover:bg-[#f0cf4d]"
                >
                  <span>Lock Binding Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
