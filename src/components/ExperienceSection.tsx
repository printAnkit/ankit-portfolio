import { experience } from "@/data/profile";
import { SectionLabel } from "./Buttons";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <SectionLabel index="04">Experience</SectionLabel>
        <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] sm:text-5xl">Where I&apos;ve worked.</h2>

        <ol className="mt-12 border-t border-ink/80">
          {experience.map((job) => (
            <li key={job.company} className="grid gap-4 border-b border-line py-9 md:grid-cols-[200px_1fr] md:gap-10">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted md:pt-2">{job.period}</p>
              <div>
                <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
                  {job.role} <span className="text-muted italic">at</span> {job.company}
                </h3>
                <p className="mt-1 text-sm text-muted">{job.place}</p>
                <ul className="mt-5 space-y-2.5 text-ink-soft">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-green" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
