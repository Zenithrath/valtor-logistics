"use client";

import { useCallback, useState } from "react";
import TitleSweepIntro from "./TitleSweepIntro";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import ProcessAndMetrics from "./ProcessAndMetrics";
import CapabilitiesAndConsole from "./CapabilitiesAndConsole";
import QuoteAndFooter from "./QuoteAndFooter";
import type { FreightService } from "@/data/valtor";

export default function ValtorLanding() {
  const [introKey, setIntroKey] = useState(0);
  const [selectedMode, setSelectedMode] =
    useState<FreightService["modeKey"]>("sea");
  const [prefilledCargo, setPrefilledCargo] = useState("");

  const handleSelectMode = useCallback((mode: FreightService["modeKey"]) => {
    setSelectedMode(mode);
    document.getElementById("console")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <>
      <TitleSweepIntro
        key={introKey}
        titles={["VALTOR FREIGHT", "VALTOR"]}
      />

      <Navbar />

      <main className="flex-1">
        <HeroSection onReplayIntro={handleReplayIntro} />
        <ServicesSection onSelectMode={handleSelectMode} />
        <ProcessAndMetrics />
        <CapabilitiesAndConsole
          initialMode={selectedMode}
          onSendEstimateToQuote={setPrefilledCargo}
        />
        <QuoteAndFooter prefilledCargo={prefilledCargo} />
      </main>
    </>
  );
}
