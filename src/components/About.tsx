"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import GlassCard from "@/components/ui/GlassCard";
import { aboutHighlights } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          endpoint="GET /about"
          title="A backend developer who thinks in systems."
          description="Six months of focused, hands-on work shipping real backend features for a production ERP application — not just tutorials."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr]">
          <GlassCard className="p-8">
            <p className="text-[15px] leading-relaxed text-muted">
              I build the parts of an application users never see, but always
              rely on: the data models, the APIs, the logic that keeps
              everything consistent under load. My current focus is on{" "}
              <span className="text-ink">Python and Django</span>, paired with{" "}
              <span className="text-ink">MySQL</span> for data design and{" "}
              <span className="text-ink">Postman</span> for verifying every
              endpoint behaves exactly as documented.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              I care about backend logic that holds up — clean schemas,
              predictable APIs, and code that&apos;s easy for the next
              developer to reason about. Data Structures &amp; Algorithms
              inform how I approach performance, and Git/GitHub keep that work
              traceable and collaborative.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-xl border border-border bg-surface/60 p-4">
              <div className="font-display text-3xl font-semibold text-accent">
                6<span className="text-base text-muted">mo</span>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="text-sm font-medium text-ink">
                  Hands-on backend experience
                </p>
                <p className="font-mono text-xs text-muted">
                  Sun Software · ERP Application
                </p>
              </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 gap-4">
            {aboutHighlights.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass flex items-center gap-3 rounded-xl px-4 py-4"
              >
                <CheckCircle2 size={18} className="shrink-0 text-accent-2" />
                <span className="text-sm font-medium text-ink">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
