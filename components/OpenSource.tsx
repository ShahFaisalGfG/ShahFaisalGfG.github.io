import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import CopyCommand from "./CopyCommand";
import Section from "./Section";
import { GitHubIcon } from "./icons";
import { moreProjects, openSource, type OpenSourceProject } from "@/lib/content";

function ProjectCard({ project, featured }: { project: OpenSourceProject; featured: boolean }) {
  const [from, to] = project.accent;
  return (
    <article
      className={`glass group relative flex flex-col overflow-hidden rounded-3xl transition-colors hover:border-white/20 ${
        featured ? "lg:col-span-3" : "lg:col-span-2"
      }`}
      style={{ boxShadow: `0 40px 100px -60px ${from}` }}
    >
      <div className="border-border relative aspect-[8/5] overflow-hidden border-b">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={featured ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 370px, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          unoptimized
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-white/90"
            style={{ background: `linear-gradient(120deg, ${from}55, ${to}55)` }}
          >
            {project.status}
          </span>
        </div>
        <p className="text-foreground/90 mt-2 font-medium">{project.tagline}</p>
        <p className="text-muted mt-3 flex-1 text-[15px] leading-relaxed">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} stack`}>
          {project.stack.map((tech) => (
            <li key={tech} className="text-muted rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-xs">
              {tech}
            </li>
          ))}
        </ul>
        {project.install && (
          <div className="mt-5">
            <CopyCommand command={project.install} />
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0b0e17] transition-transform hover:-translate-y-px"
          >
            <GitHubIcon size={15} />
            GitHub
          </a>
          {project.download && (
            <a
              href={project.download.href}
              target="_blank"
              rel="noreferrer"
              className="glass text-foreground hover:border-border-strong inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors"
            >
              <Download size={15} aria-hidden />
              {project.download.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function OpenSource() {
  return (
    <Section
      id="open-source"
      eyebrow="Open source"
      title="Free tools I build and maintain"
      description="An offline AI studio for speech, translation, and voice cloning, an Agent Skill for coding agents, and tools for Windows and the web. Every one is open source, runs on your own machine, and collects no data."
    >
      <div className="grid gap-6 lg:grid-cols-6">
        {openSource.map((project, index) => (
          <ProjectCard key={project.name} project={project} featured={index < 2} />
        ))}
      </div>

      <div className="mt-14">
        <h3 className="text-subtle font-mono text-xs tracking-[0.18em] uppercase">More on GitHub</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {moreProjects.map((project) => (
            <li key={project.name}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="glass group flex h-full items-start justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-white/20"
              >
                <span>
                  <span className="font-medium">{project.name}</span>
                  <span className="text-muted mt-1.5 block text-sm leading-relaxed">{project.description}</span>
                  <span className="text-subtle mt-3 block font-mono text-xs">{project.language}</span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-subtle group-hover:text-foreground mt-1 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
