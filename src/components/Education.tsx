"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { education } from "@/lib/data";

export default function Education() {
  const pct = (parseFloat(education.cgpa) / parseFloat(education.scale)) * 100;

  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel endpoint="GET /education" title="Academic foundation" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="glass mt-12 flex flex-col items-start gap-8 rounded-3xl p-8 shadow-glass sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <GraduationCap size={22} />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {education.institution}
              </h3>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20">
              <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#4F8CFF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 34}
                  initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                  whileInView={{
                    strokeDashoffset: 2 * Math.PI * 34 * (1 - pct / 100),
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-lg font-semibold text-ink">
                  {education.cgpa}
                </span>
                <span className="font-mono text-[10px] text-faint">
                  / {education.scale}
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-ink">CGPA</p>
              <p className="font-mono text-xs text-muted">Academic Performance</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
