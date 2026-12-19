import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { SystemsShowcase } from "@/components/home/SystemsShowcase";
import { FeaturedSpecimens } from "@/components/home/FeaturedSpecimens";
import { MicroscopicPreview } from "@/components/home/MicroscopicPreview";
import { LabsPreview } from "@/components/home/LabsPreview";
import { LearningPathwaysPreview } from "@/components/home/LearningPathwaysPreview";
import { ScientificStandardsSection } from "@/components/home/ScientificStandardsSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <SystemsShowcase />
      <FeaturedSpecimens />
      <MicroscopicPreview />
      <LabsPreview />
      <LearningPathwaysPreview />
      <ScientificStandardsSection />
    </main>
  );
}
