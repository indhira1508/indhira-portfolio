"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel
          endpoint="GET /skills"
          title="Stack &amp; tools"
          description="Grouped the way I reach for them — backend logic first, data layer underneath, tooling to keep it all reliable."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass group rounded-2xl p-6 shadow-glass transition-colors hover:border-accent/40"
            >
              <p className="font-mono text-[11px] text-accent-2">
                {group.endpoint}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-muted transition-colors group-hover:border-accent/30 group-hover:text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
