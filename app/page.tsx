import Hero from "@/components/Hero";
import StickyScrollLayout from "@/components/StickyScrollLayout";
import {
  Capabilities,
  Automations,
  ModelOps,
  Integrations,
  Engagement,
  Access
} from "@/components/ContentSections";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SILENT OPERATOR | AI Services",
  description: "Exclusive AI Automation & Agentic Workflows.",
};

export default function Home() {
  return (
    <main className="w-full bg-black text-white selection:bg-purple-500/30 selection:text-white">
      <Hero />

      <StickyScrollLayout>
        <div className="space-y-0">
          <Capabilities />
          <Automations />
          <ModelOps />
          <Integrations />
          <Engagement />
          <Access />
        </div>
      </StickyScrollLayout>

      <footer className="w-full bg-black text-white/20 py-12 text-center text-xs font-mono uppercase tracking-widest border-t border-white/5">
        &copy; 2024 Silent Operator. All Rights Reserved.
      </footer>
    </main>
  );
}
