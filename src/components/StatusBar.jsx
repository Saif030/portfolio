import { useEffect, useState } from "react";

const links = [
  { label: "about", href: "#about" },
  { label: "work", href: "#work" },
  { label: "projects", href: "#projects" },
  { label: "hackathons", href: "#hackathons" },
  { label: "contact", href: "#contact" },
];

export default function StatusBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 1000 * 30);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-muted">
          <span className="h-2 w-2 rounded-full bg-accent2 animate-pulseDot" />
          <span className="text-text">saif@portfolio</span>
          <span>:~$</span>
          <span className="text-accent2">available for work</span>
          <span className="animate-blink text-accent2">_</span>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted transition-colors hover:text-accent"
            >
              ./{l.label}
            </a>
          ))}
        </nav>
        <div className="text-muted">
          IST <span className="text-text">{time}</span>
        </div>
      </div>
    </header>
  );
}
