import { SiAndroid, SiFirebase, SiJetpackcompose, SiKotlin } from "react-icons/si";
import { androidApps } from "@/data/profile";
import { SectionLabel } from "./Buttons";

/** Still diagram: how data moves through the app, left to right. */
function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-3" aria-label="How it works">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          {i > 0 && (
            <span className="mx-1.5 text-muted" aria-hidden>
              →
            </span>
          )}
          <span
            className={`rounded-[6px] border px-2.5 py-1.5 font-mono text-[11px] ${
              i === 1 ? "border-green bg-green text-paper" : "border-line bg-paper text-ink-soft"
            }`}
          >
            {s}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function AndroidSection() {
  return (
    <section id="mobile" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <SectionLabel index="02">Mobile</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.1] tracking-[-0.02em] sm:text-5xl">
            Two Android apps, written in Kotlin.
          </h2>
          <ul className="flex items-center gap-4 text-[26px]" aria-label="Built with">
            <li title="Kotlin">
              <SiKotlin color="#7F52FF" aria-label="Kotlin" />
            </li>
            <li title="Jetpack Compose">
              <SiJetpackcompose color="#4285F4" aria-label="Jetpack Compose" />
            </li>
            <li title="Android">
              <SiAndroid color="#3DDC84" aria-label="Android" />
            </li>
            <li title="Firebase">
              <SiFirebase color="#DD2C00" aria-label="Firebase" />
            </li>
          </ul>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {androidApps.map((a) => (
            <article key={a.name} className="flex flex-col rounded-[10px] border border-line bg-paper-deep/50 p-8">
              <h3 className="font-serif text-3xl tracking-tight">{a.name}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{a.body}</p>
              <div className="mt-8 border-t border-line pt-6">
                <Flow steps={a.flow} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
