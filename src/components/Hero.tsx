import type { CSSProperties } from "react";
import { heroFacts, profile } from "@/data/profile";
import BrowserFrame from "./BrowserFrame";
import { PrimaryButton, SecondaryButton } from "./Buttons";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex min-h-[calc(100svh-68px)] max-w-[1200px] items-center px-6 py-14">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <a
            href="#contact"
            className="rise group inline-flex items-center gap-2.5 rounded-full border border-green/25 bg-green/[0.07] py-1.5 pl-3 pr-4 text-[13px] text-green transition-colors hover:border-green/50"
            style={d(0)}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            {profile.availability}
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
              →
            </span>
          </a>
          <p className="rise mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted" style={d(50)}>
            Full stack software engineer · {profile.location}
          </p>
          <h1
            className="rise mt-6 font-serif text-[2.6rem] leading-[1.06] tracking-[-0.02em] sm:text-[3.2rem] lg:text-[3.35rem]"
            style={d(100)}
          >
            I build software end to end, from the database to the <em className="text-green">screen.</em>
          </h1>
          <p className="rise mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink-soft" style={d(200)}>
            Right now I&apos;m building Predict, a healthcare platform that runs OPTM Health Care&apos;s clinics. I
            designed its database, wrote its APIs and screens, built its Android apps and run it on AWS.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={d(300)}>
            <PrimaryButton href="#work">See my work</PrimaryButton>
            <SecondaryButton href={profile.resume} download={profile.resumeName}>
              Download resume
            </SecondaryButton>
          </div>
          <dl className="rise mt-12 grid max-w-[34rem] grid-cols-3 border-t border-line pt-6" style={d(400)}>
            {heroFacts.map((f) => (
              <div key={f.label} className="pr-4">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-serif text-3xl tracking-tight">{f.value}</dd>
                <dd className="mt-1 text-[13px] leading-snug text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise relative pb-10 lg:pb-16" style={d(250)}>
          <BrowserFrame
            src="/work/predict-patient.png"
            alt="Predict patient portal: biological age, health domains and biomarkers"
            host="predictfitdemo.vercel.app"
            preload
            sizes="(min-width: 1024px) 600px, 100vw"
          />
          <BrowserFrame
            src="/work/predict-ops.png"
            alt="Predict operations console: lead journey and messages waiting on the team"
            host="predictfitdemo-ops.vercel.app"
            sizes="(min-width: 1024px) 330px, 55vw"
            className="absolute -bottom-2 -left-4 w-[55%] sm:-left-8 lg:-left-12"
          />
        </div>
      </div>
    </section>
  );
}
