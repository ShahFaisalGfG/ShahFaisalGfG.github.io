import Image from "next/image";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import Section from "./Section";
import { workProjects } from "@/lib/content";

export default function WorkProjects() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="AI products and backends I've built for clients"
      description="Client and company projects. The code is private, so here is what each product does and the part I own."
    >
      <div className="flex flex-col gap-20 sm:gap-24">
        {workProjects.map((project, index) => (
          <article key={project.name} className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <div className={`lg:sticky lg:top-24 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="glass group relative overflow-hidden rounded-2xl p-1.5 shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0b0e17]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    unoptimized
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-accent font-mono text-xs tracking-[0.14em] uppercase">{project.kind}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
                {project.featured && (
                  <span className="bg-brand rounded-full px-2.5 py-1 text-xs font-medium text-white">Featured</span>
                )}
                <span className="border-border text-muted inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs">
                  <Lock size={12} aria-hidden />
                  Private code
                </span>
              </div>
              <p className="text-foreground/90 mt-4 leading-relaxed">{project.summary}</p>
              <p className="text-muted mt-3 leading-relaxed">{project.role}</p>
              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((point) => (
                  <li key={point} className="text-muted flex gap-3 text-[15px] leading-relaxed">
                    <span className="bg-brand-2/15 text-accent mt-0.5 grid size-5 shrink-0 place-items-center rounded-md">
                      <Check size={13} strokeWidth={3} aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} stack`}>
                {project.stack.map((tech) => (
                  <li key={tech} className="text-muted rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-xs">
                    {tech}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group text-foreground hover:text-accent mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                >
                  {project.link.label}
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
