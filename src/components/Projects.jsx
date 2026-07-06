import SectionLabel from "./SectionLabel";
import { ArrowUpRight } from "lucide-react";
import { TechIcon } from "./icons";
import gif5 from "../assets/gif5.gif";

const projects = [
    {
    name: "what.cook",
    tagline: "AI-Powered Cooking Platform",
    url: "https://what-cooks.vercel.app",
    stack: ["React 19", "Node.js", "Express", "OpenAI API","Appwrite"],
    points: [
      "AI-powered recipe generation with step-by-step cooking instructions",
      "Comprehensive nutritional information display (calories, protein, carbs, fat)",
      "Smart recipe categorization system for dietary preferences.",
      "Real-time ingredient processing and recipe matching.",
    ],
    accent: "accent",
  },
  {
    name: "what.ai",
    tagline: "AI-Powered Productivity Platform",
    url: "https://what-ai-t53p.vercel.app",
    stack: ["React 19", "Node.js", "Express", "MongoDB", "OpenAI API", "Groq SDK", "Clerk", "Cloudinary"],
    points: [
      "5+ AI-powered tools in one platform — article writer, blog title generator, resume analyzer, background/object removal, code generator.",
      "ATS-style resume analyzer with PDF parsing and job-description matching to generate automated match scores.",
      "Streaming AI code generation with real-time token rendering for lower perceived latency.",
      "Freemium model with credit-based usage tracking and a premium tier.",
    ],
    accent: "accent",
  },
  {
    name: "what.blog",
    tagline: "Full-Stack Blogging Platform",
    url: "https://what-blog-0.appwrite.network",
    stack: ["React 19", "React Router", "Vite 6", "Appwrite", "Tailwind CSS v4", "TinyMCE"],
    points: [
      "Full publishing platform with rich-text editing for creating and reading posts.",
      "Auth system with email/password flows and role-based Appwrite permissions.",
      "TinyMCE editor plus real-time sync via Appwrite's real-time database API.",
      "Responsive, dark-themed UI with a modular component architecture.",
    ],
    accent: "accent2",
  },
  {
    name: "what.remove",
    tagline: "Background Removal SaaS Platform",
    url: "https://what-remove-3wds-liard.vercel.app",
    stack: ["React", "Node.js", "MongoDB", "Clerk", "Stripe API", "Multer", "remove.bg API"],
    points: [
      "Automated AI background removal via the remove.bg API.",
      "Credit-based payment system with Stripe for metered API usage.",
      "Secure auth with Clerk and RESTful APIs to manage users, credits, and image processing end-to-end.",
    ],
    accent: "accent",
  },
  {
    name: "what.chat",
    tagline: "AI Chat Application",
    url: "https://what-chat-3d22.vercel.app",
    stack: ["React", "Node.js", "Express", "MongoDB", "NVIDIA API", "Tailwind CSS"],
    points: [
      "Full-stack real-time AI chat platform integrating 4 LLMs (Kimi, Mistral, Qwen, Phi-4) via NVIDIA's OpenAI-compatible API with dynamic model switching.",
      "Persistent, MongoDB-backed chat sessions supporting history, rename, and delete operations, improving user retention across sessions.",
      "Responsive, dark-themed UI with markdown and syntax-highlighted code rendering to improve developer readability.",
    ],
    accent: "accent2",
  },
  {
    name: "what.movies",
    tagline: "Movie Listing Web Application",
    url: null,
    stack: ["React", "Supabase", "Vite", "TMDB Api", "Tailwind CSS"],
    points: [
      "Full-feature movie listing platform with user authentication using Supabase Auth.",
      "Protected routes and session management for secure access to content.",
      "Integrated TMDB API to fetch and display real-time movie data.",
    ],
    accent: "accent",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel index="04" label="Projects" />
        <div className="mb-2 flex items-center gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            Products, shipped
          </h2>
          <img src={gif5} alt="Projects" className="h-20 w-20" />
        </div>
        <p className="mb-6 max-w-xl text-muted">
          Five production SaaS applications, built solo end to end.
        </p>

        <div className="grid gap-6">
          {projects.map((p) => {
            const CardTag = p.url ? "a" : "div";
            const cardProps = p.url
              ? { href: p.url, target: "_blank", rel: "noreferrer" }
              : {};
            return (
            <CardTag
              key={p.name}
              {...cardProps}
              className="group relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 sm:p-8"
            >
              <div
                className={`absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-20 ${
                  p.accent === "accent" ? "bg-accent" : "bg-accent2"
                }`}
              />
              <div className="relative flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-text">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{p.tagline}</p>
                </div>
                {p.url ? (
                  <span className="flex items-center gap-1 font-mono text-xs text-accent2 opacity-0 transition-opacity group-hover:opacity-100">
                    visit <ArrowUpRight size={14} />
                  </span>
                ) : (
                  <span className="font-mono text-xs text-muted">source available on request</span>
                )}
              </div>

              <ul className="relative mt-5 space-y-2">
                {p.points.map((pt, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted">
                    <span className="mt-1 text-accent">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="flex items-center gap-1.5 rounded-md border border-border bg-surface2 px-2 py-1 font-mono text-[11px] text-muted"
                  >
                    <TechIcon name={s} size={12} className="text-accent2" />
                    {s}
                  </span>
                ))}
              </div>
            </CardTag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
