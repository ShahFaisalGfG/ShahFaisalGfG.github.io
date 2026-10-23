import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./icons";
import { profile } from "@/lib/content";

const links = [
  { href: profile.linkedin, label: "LinkedIn", detail: "in/shahfaisalgfg", Icon: LinkedInIcon },
  { href: profile.github, label: "GitHub", detail: "ShahFaisalGfG", Icon: GitHubIcon },
  { href: profile.whatsapp, label: "WhatsApp", detail: "Message me", Icon: WhatsAppIcon },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pt-8 pb-16 sm:px-8 sm:pt-12">
      <div className="glass relative isolate overflow-hidden rounded-[2rem] px-6 py-14 sm:px-14 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-20 h-80 w-[28rem] rounded-full bg-[#3b82f6]/25 blur-[100px]" />
          <div className="absolute -right-20 -bottom-32 h-80 w-[28rem] rounded-full bg-[#a855f7]/25 blur-[100px]" />
          <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_20%,transparent_80%)]" />
        </div>
        <p className="text-accent font-mono text-xs font-medium tracking-[0.18em] uppercase">Contact</p>
        <h2 id="contact-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Open to backend Python roles.
        </h2>
        <p className="text-muted mt-5 max-w-xl text-lg leading-relaxed">The fastest way to reach me is email.</p>
        <a
          href={`mailto:${profile.email}`}
          className="bg-brand mt-9 inline-flex w-fit max-w-full items-center gap-2.5 rounded-full px-6 py-3.5 font-medium text-white shadow-[0_10px_30px_-10px_rgb(99_102_241/0.9)] transition-transform hover:-translate-y-0.5"
        >
          <Mail size={18} aria-hidden className="shrink-0" />
          <span className="truncate">{profile.email}</span>
        </a>
        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {links.map(({ href, label, detail, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="glass group flex items-center gap-3 rounded-2xl p-4 transition-colors hover:border-white/20"
              >
                <span className="text-foreground grid size-10 place-items-center rounded-xl bg-white/[0.06]">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="text-muted block truncate text-sm">{detail}</span>
                </span>
                <ArrowUpRight size={16} className="text-subtle group-hover:text-foreground transition-colors" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="text-subtle mt-12 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <a
          href="https://github.com/ShahFaisalGfG/ShahFaisalGfG.github.io"
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground transition-colors"
        >
          Built with Next.js and Tailwind CSS · Source on GitHub
        </a>
      </footer>
    </section>
  );
}
