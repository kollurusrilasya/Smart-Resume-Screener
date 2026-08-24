import React from "react";
import Hero from "@/components/layout/Hero";
import FeatureCards from "@/components/layout/FeatureCards";
import StatsStrip from "@/components/layout/StatsStrip";

export default function Landing() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <FeatureCards />
    </>
  );
}
