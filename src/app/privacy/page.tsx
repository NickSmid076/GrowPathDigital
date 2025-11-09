import PrivacyHero from "@/components/privacy/PrivacyHero";
import PrivacyTiles from "@/components/privacy/PrivacyTiles";
import PrivacyAccordion from "@/components/privacy/PrivacyAccordion";
import Badges from "@/components/privacy/Badges";
import RelatedDocs from "@/components/privacy/RelatedDocs";
import PolicyJsonLd from "@/components/privacy/PolicyJsonLd";

export const metadata = {
  title: "Privacy & Compliance - GrowPath Digital",
  description: "Transparency, compliance, and privacy details for all GrowPath Digital tools, calculators, and AI systems.",
};

export default function PrivacyPage() {
  return (
    <>
      <PolicyJsonLd />
      
      <div className="min-h-screen bg-gradient-to-br from-[#0C2340] via-[#0F2B4A] to-[#050C17] relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-[120px] py-16 space-y-16">
          <PrivacyHero />
          <PrivacyTiles />
          <PrivacyAccordion />
          <Badges />
          <RelatedDocs />
        </div>
      </div>
    </>
  );
}
