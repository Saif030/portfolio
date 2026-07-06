import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section id="about" className="relative border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel index="01" label="About" />
        <h2 className="font-display text-3xl font-semibold text-text sm:text-4xl">
          Shipping is the point.
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <p className="text-lg leading-relaxed text-muted">
            I build full products, not just features. Across three SaaS
            applications I've handled everything myself — the React frontend,
            the Express/Node backend, authentication, payments, and the AI
            integrations that make the product actually useful. what.ai
            bundles five AI tools into one platform for creators and job
            seekers; what.remove turns a single API call into a metered,
            monetized product; what.blog is a full publishing platform with
            real-time sync. I care about the parts most people skip: clean
            REST APIs, secure auth flows, and interfaces that don't get in
            the way.
          </p>
          <div className="rounded-xl border border-border bg-surface p-6 font-mono text-sm">
            <div className="mb-4 text-muted">// currently</div>
            <ul className="space-y-3 text-text">
              <li className="flex items-start gap-2">
                <span className="text-accent">▸</span>
                B.Tech Electrical Engineering, DTU
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">▸</span>
                Building & shipping MERN SaaS products
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">▸</span>
                DSA + Agile, on the side
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
