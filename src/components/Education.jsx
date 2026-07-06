import SectionLabel from "./SectionLabel";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="work" className="relative border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel index="02" label="Education" />
        <h2 className="mb-10 font-display text-3xl font-semibold text-text sm:text-4xl">
          Foundation
        </h2>

        <div className="flex items-start gap-5 rounded-xl border border-border bg-surface p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface2 text-accent">
            <GraduationCap size={22} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-text">
                B.Tech in Electrical Engineering
              </h3>
              <span className="font-mono text-xs text-muted">2025 – 2029</span>
            </div>
            <p className="mt-1 text-sm text-muted">
              Delhi Technological University, Delhi, India
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Relevant coursework: Data Structures & Algorithms, Programming
              Fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
