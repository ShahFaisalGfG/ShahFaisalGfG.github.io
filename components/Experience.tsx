import Section from "./Section";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="border-border relative ml-1.5 border-l">
        {experience.map((job) => (
          <li key={job.company} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-[#070912] ${
                job.current ? "bg-brand shadow-[0_0_0_4px_rgb(99_102_241/0.2)]" : "bg-[#3a4157]"
              }`}
            />
            <div className="grid gap-2 sm:grid-cols-[200px_1fr] sm:gap-8">
              <p className="text-muted font-mono text-sm sm:pt-0.5">{job.period}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.title} <span className="text-muted font-normal">at {job.company}</span>
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="text-muted flex gap-3 text-[15px] leading-relaxed">
                      <span aria-hidden className="bg-accent/70 mt-[0.6rem] size-1.5 shrink-0 rounded-full" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
