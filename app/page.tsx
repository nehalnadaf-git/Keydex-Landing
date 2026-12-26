import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { AppIntegrationRibbon } from '@/components/AppIntegrationRibbon';
import { HowItWorks } from '@/components/HowItWorks';
import { PainComparison } from '@/components/PainComparison';
import { InteractiveDemo } from '@/components/InteractiveDemo';
import { ScreenShowcase } from '@/components/ScreenShowcase';
import { FeatureVault } from '@/components/FeatureVault';
import { ComparisonTable } from '@/components/ComparisonTable';
import { OfflineSecurity } from '@/components/OfflineSecurity';
import { FAQSection } from '@/components/FAQSection';
import { FounderNote } from '@/components/FounderNote';
import { FinalCTA } from '@/components/FinalCTA';

export default function LandingPage() {
  return (
    <>
      {/* 1. Sticky Navigation */}
      <Navigation />

      <main className="min-h-screen bg-canvas text-ink">
        {/* 2. Hero Section with Answer-First Lead & Mockup */}
        <Hero />

        {/* 3. App Integration Ribbon */}
        <AppIntegrationRibbon />

        {/* 4. Effortless 3-Step Mechanics */}
        <HowItWorks />

        {/* 5. Pain Point vs Solution Comparison */}
        <PainComparison />

        {/* 6. Interactive Keyboard Simulator (All Tabs in SSR DOM) */}
        <InteractiveDemo />

        {/* 7. Real Screenshot Showcase (All Tabs in SSR DOM) */}
        <ScreenShowcase />

        {/* 8. The 6 Locked Feature Pillars (Linked to Dedicated Pages) */}
        <FeatureVault />

        {/* 9. Verified Side-by-Side Comparison Table */}
        <ComparisonTable />

        {/* 10. Local-First & Encrypted Privacy Guarantee */}
        <OfflineSecurity />

        {/* 11. Frequently Asked Questions (All Answers in SSR DOM) */}
        <FAQSection />

        {/* 12. Founder Note & Story */}
        <FounderNote />
      </main>

      {/* 13. Final CTA & 4-Column SEO Link Hub Footer */}
      <FinalCTA />
    </>
  );
}
