import { lokaci } from "@/data/profile";
import BrowserFrame from "./BrowserFrame";
import { SectionLabel } from "./Buttons";

export default function LokaciSection() {
  return (
    <section id="lokaci" className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <SectionLabel index="03">
          {lokaci.company} · {lokaci.period}
        </SectionLabel>
        <h2 className="max-w-3xl font-serif text-4xl leading-[1.1] tracking-[-0.02em] sm:text-5xl">
          Products I built for salons at Lokaci.
        </h2>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {lokaci.projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block transition-transform duration-300 hover:-translate-y-0.5"
            >
              <BrowserFrame src={p.image} alt={`${p.name}: ${p.kind}`} host={p.host} sizes="(min-width: 768px) 560px, 100vw" />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl tracking-tight">
                  <span className="link-draw">{p.name}</span>
                </h3>
                <span className="font-mono text-xs text-muted">{p.kind}</span>
              </div>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
            </a>
          ))}
        </div>

        <a
          href={lokaci.crm.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-14 grid gap-10 rounded-[10px] border border-line bg-paper p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14"
        >
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-serif text-3xl tracking-tight">
                <span className="link-draw">{lokaci.crm.name}</span>
              </h3>
              <span className="font-mono text-xs text-muted">{lokaci.crm.kind}</span>
            </div>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{lokaci.crm.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Modules">
              {lokaci.crm.modules.map((m) => (
                <li key={m} className="rounded-full border border-line bg-paper-deep/60 px-3 py-1 text-sm text-ink-soft">
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-7 inline-flex items-center gap-2 font-mono text-sm text-green">
              {lokaci.crm.host}
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                ↗
              </span>
            </p>
          </div>
          <div className="flex flex-col justify-center border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <p className="font-serif text-7xl tracking-tight text-green">{lokaci.crm.fact}</p>
            <p className="mt-2 max-w-[16rem] text-muted">{lokaci.crm.factLabel}</p>
          </div>
        </a>
      </div>
    </section>
  );
}
