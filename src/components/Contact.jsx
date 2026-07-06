import { Mail } from "lucide-react";

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.78 24h20.44C23.2 24 24 23.22 24 22.25V1.75C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid-bg relative overflow-hidden rounded-2xl border border-border bg-surface px-8 py-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg/60" />
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface2 px-3 py-1 font-mono text-[11px] text-accent2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent2 animate-pulseDot" />
              status: open to opportunities
            </div>
            <h2 className="font-display text-3xl font-semibold text-text sm:text-4xl">
              Let's build something
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              Open to internships, freelance work, and collaborations. The
              fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:saifansari0115@gmail.com"
                className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                <Mail size={16} />
                saifansari0115@gmail.com
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-5">
              <a
                href="https://github.com/Saif030"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <GithubIcon /> github.com/Saif030
              </a>
              <a
                href="https://linkedin.com/in/saif-ansari-533182325"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
