import { predict } from "@/data/profile";
import BrowserFrame from "./BrowserFrame";
import { SecondaryButton, SectionLabel } from "./Buttons";
import InView from "./InView";

export default function PredictSection() {
  return (
    <section id="work" className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <SectionLabel index="01">Current work · {predict.period}</SectionLabel>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] sm:text-5xl">
              Predict, a healthcare platform I designed and build.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">{predict.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {predict.stack.map((s) => (
                <li key={s} className="rounded-[5px] border border-line bg-paper px-2.5 py-1 font-mono text-xs text-ink-soft">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[10px] border border-green/25 bg-paper p-7">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-green">
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
              In production
            </p>
            <h3 className="mt-3 font-serif text-2xl tracking-tight">{predict.client.name}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{predict.client.body}</p>
            <div className="mt-5">
              <SecondaryButton href={predict.url} external>
                Visit predict.fit ↗
              </SecondaryButton>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-serif text-3xl tracking-tight">Three apps, all live. Try them.</h3>
          <p className="text-sm text-muted">Demo logins with fictional data. Pick a role on the sign-in page.</p>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {predict.demos.map((d) => (
            <a
              key={d.name}
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col transition-transform duration-300 hover:-translate-y-0.5"
            >
              <BrowserFrame src={d.image} alt={`Predict ${d.name}`} host={d.host} sizes="(min-width: 1024px) 380px, 100vw" />
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h4 className="font-serif text-2xl tracking-tight">
                  <span className="link-draw">{d.name}</span>
                </h4>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{d.kind}</span>
              </div>
              <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{d.body}</p>
              <p className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
                <span className="text-muted">{d.login}</span>
                <span className="font-medium text-green transition-transform group-hover:translate-x-0.5">
                  Open ↗
                </span>
              </p>
            </a>
          ))}
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:items-center">
          <div>
            <h3 className="font-serif text-3xl leading-tight tracking-tight">{predict.partner.title}</h3>
            <p className="mt-4 leading-relaxed text-ink-soft">{predict.partner.body}</p>
          </div>
          <div className="relative pb-16 sm:pb-24">
            <BrowserFrame
              src={predict.partner.images[0].src}
              alt={predict.partner.images[0].alt}
              host="Partner panel · Today"
              sizes="(min-width: 1024px) 620px, 90vw"
              className="w-[88%]"
            />
            <BrowserFrame
              src={predict.partner.images[1].src}
              alt={predict.partner.images[1].alt}
              host="Partner panel · Patients"
              sizes="(min-width: 1024px) 420px, 60vw"
              className="absolute bottom-0 right-0 w-[60%]"
            />
          </div>
        </div>

        <InView className="mt-20">
          <div className="h-px bg-line">
            <div className="reveal-line h-px bg-green" />
          </div>
          <div className="grid gap-x-12 gap-y-10 pt-10 md:grid-cols-2">
            {predict.points.map((p, i) => (
              <div key={p.title} className="flex gap-5">
                <span className="font-serif text-2xl text-green italic">{i + 1}.</span>
                <div>
                  <h3 className="font-serif text-2xl tracking-tight">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </InView>
      </div>
    </section>
  );
}
