import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./icons";
import { dayToDay, featuredProjects } from "@/lib/content";
import { profile } from "@/lib/profile";

const socials = [
  { href: profile.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-[-10%] h-[520px] w-[620px] rounded-full bg-[#3b82f6]/25 blur-[120px]" />
        <div className="absolute top-10 right-[-10%] h-[480px] w-[560px] rounded-full bg-[#a855f7]/20 blur-[120px]" />
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_40%_30%,#000_30%,transparent_80%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="min-w-0">
          <p
            className="rise glass text-muted inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.current} · {profile.location}
          </p>

          <p
            className="rise text-muted mt-8 font-mono text-sm"
            style={{ animationDelay: "0.06s" }}
          >
            {profile.name} · {profile.role}
          </p>
          <h1
            className="rise mt-3 text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.35rem]"
            style={{ animationDelay: "0.12s" }}
          >
            I build <span className="text-gradient">AI automation</span> and the{" "}
            <span className="text-gradient">full stack</span> it runs on.
          </h1>
          <p
            className="rise text-muted mt-6 max-w-xl text-lg leading-relaxed"
            style={{ animationDelay: "0.2s" }}
          >
            {profile.intro}
          </p>

          <div
            className="rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.28s" }}
          >
            <a
              href="#work"
              className="bg-brand group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgb(99_102_241/0.9)] transition-transform hover:-translate-y-0.5"
            >
              See my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="glass text-foreground hover:border-border-strong inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors"
            >
              <Mail size={16} />
              {profile.email}
            </a>
          </div>

          <ul
            className="rise mt-8 flex items-center gap-2"
            style={{ animationDelay: "0.34s" }}
            aria-label="Elsewhere"
          >
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-muted hover:text-foreground glass inline-grid size-10 place-items-center rounded-full transition-colors"
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-label="Featured projects"
          className="rise glass relative min-w-0 rounded-3xl p-2 shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)]"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex items-center justify-between px-4 pt-3 pb-2">
            <p className="text-sm font-medium">Featured projects</p>
            <span className="text-subtle font-mono text-xs">open source</span>
          </div>
          <ul className="flex flex-col">
            {featuredProjects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-white/[0.04]"
                >
                  <Image
                    src={project.icon}
                    alt=""
                    width={44}
                    height={44}
                    className="size-11 shrink-0 rounded-xl"
                    unoptimized
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-medium">{project.name}</span>
                      <span className="text-subtle font-mono text-[11px]">{project.status}</span>
                    </span>
                    <span className="text-muted mt-0.5 block text-sm leading-snug">{project.tagline}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-subtle group-hover:text-foreground shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="rise mx-auto mt-20 max-w-6xl px-5 sm:mt-24 sm:px-8" style={{ animationDelay: "0.4s" }}>
        <p className="text-subtle font-mono text-xs tracking-[0.18em] uppercase">Day to day</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {dayToDay.map((area) => (
            <li key={area} className="glass text-foreground/85 rounded-full px-4 py-2 text-sm">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
