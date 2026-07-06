import SectionLabel from "./SectionLabel";
import { Bot, CreditCard, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: Bot,
    title: "AI integration",
    desc: "Wiring OpenAI and Groq into real product features — resume scoring, streaming code gen, content tools.",
  },
  {
    icon: CreditCard,
    title: "Monetization",
    desc: "Credit-based usage tracking and Stripe-powered subscriptions that turn an API call into a business.",
  },
  {
    icon: ShieldCheck,
    title: "Auth & data",
    desc: "Clerk, JWT, and role-based permissions across Mongo, Postgres, and Appwrite backends.",
  },
];

export default function Focus() {
  return (
    <section id="hackathons" className="relative border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel index="05" label="Focus" />
        <h2 className="mb-10 font-display text-3xl font-semibold text-text sm:text-4xl">
          What I keep building
        </h2>

        <div className="grid gap-5 sm:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-surface2 text-accent2">
                <it.icon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-text">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {it.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
