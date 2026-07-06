import SectionLabel from "./SectionLabel";
import { TechIcon } from "./icons";
import gif4 from "../assets/gif4.gif";

const groups = [
  { label: "Languages", items: ["JavaScript", "Python", "C"] },
  {
    label: "Frontend",
    items: ["React.js", "Redux", "Context API", "React Router", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Clerk", "Supabase", "Appwrite"],
  },
  { label: "Databases", items: ["MongoDB", "Mongoose ODM", "PostgreSQL"] },
  { label: "DevOps / Cloud", items: ["Docker", "GitHub Actions", "Vercel", "Cloudinary", "ImageKit"] },
  { label: "Tools", items: ["Git", "GitHub", "Postman", "Vite", "VS Code", "ESLint", "Prettier"] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel index="03" label="Skills" />
        <div className="flex items-center gap-4 mb-4">
          <h2 className="font-display text-3xl font-semibold text-text sm:text-4xl">
            The stack
          </h2>
          <img src={gif4} alt="Skills" className="h-20 w-20" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {groups.map((g) => (
            <div
              key={g.label}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <div className="mb-3 font-mono text-xs uppercase tracking-widest text-accent2">
                {g.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-1.5 rounded-md border border-border bg-surface2 px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-text"
                  >
                    <TechIcon name={item} className="text-accent2" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
