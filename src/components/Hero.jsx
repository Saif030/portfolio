import { useEffect, useState } from "react";
import CircuitBackground from "./CircuitBackground";

const FULL_TEXT = "full-stack developer building AI-powered SaaS, end to end.";

export default function Hero() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(FULL_TEXT.slice(0, i));
      if (i >= FULL_TEXT.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="grid-bg absolute inset-0" />
      <CircuitBackground />

      <div className="relative mx-auto max-w-5xl px-6 py-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
          New Delhi, India · B.Tech EE, DTU
        </div>

        <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-text sm:text-6xl md:text-7xl">
          Saif Ansari
        </h1>

        <p className="mt-5 max-w-2xl font-mono text-base text-accent2 sm:text-lg">
          <span className="text-muted">$</span> {typed}
          <span className="animate-blink">▌</span>
        </p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          I design and ship production SaaS on the MERN stack — from AI integrations
          and payment systems to auth and deploys. Three products live, all built solo.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(124,156,255,0.4)]"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border px-5 py-2.5 font-medium text-text transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
