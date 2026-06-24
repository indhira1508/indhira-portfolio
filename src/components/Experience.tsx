"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          endpoint="GET /experience"
          title="Where I've built things"
          description="A focused internship turning backend requirements into working ERP features."
        />

        <div className="relative mt-14 pl-8">
          <div className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-accent via-border to-transparent" />

          {experience.map((job, i) => (
            <motion.div
              key={job.role + i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="relative mb-4"
            >
              <span className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent shadow-glow">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>

              <div className="glass rounded-2xl p-7 shadow-glass">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-ink">
                      <Briefcase size={16} className="text-accent" />
                      <h3 className="font-display text-xl font-semibold">
                        {job.role}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-accent-2">{job.company}</p>
                  </div>
                  <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
                    {job.period} · {job.duration}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point, pi) => (
                    <li
                      key={pi}
                      className="flex gap-3 text-[14px] leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
