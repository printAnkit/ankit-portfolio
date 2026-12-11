import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { certifications, education, profile } from "@/data/profile";
import { PrimaryButton, SecondaryButton, SectionLabel } from "./Buttons";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <SectionLabel index="06">Contact</SectionLabel>
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] sm:text-6xl">
              Have a product to build? <em className="text-green">Write to me.</em>
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="link-draw mt-8 inline-block break-all font-serif text-2xl text-ink-soft sm:text-3xl"
            >
              {profile.email}
            </a>
            <a href={profile.phoneHref} className="link-draw mt-3 block w-fit font-serif text-2xl text-ink-soft sm:text-3xl">
              {profile.phone}
            </a>
            <div className="mt-10 flex flex-wrap gap-3">
              <PrimaryButton href={`mailto:${profile.email}`}>Email me</PrimaryButton>
              <SecondaryButton href={profile.whatsapp} external>
                <FaWhatsapp aria-hidden /> WhatsApp
              </SecondaryButton>
              <SecondaryButton href={profile.linkedin} external>
                <FaLinkedinIn aria-hidden /> LinkedIn
              </SecondaryButton>
              <SecondaryButton href={profile.github} external>
                <FaGithub aria-hidden /> GitHub
              </SecondaryButton>
            </div>
          </div>

          <div className="space-y-10 lg:pt-3">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">Education</h3>
              <p className="mt-3 font-serif text-xl">{education.degree}</p>
              <p className="text-ink-soft">
                {education.school} · {education.period}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">Certifications</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-3"
                    >
                      <span>
                        <span className="link-draw">{c.name}</span>
                        <span className="block text-sm text-muted">
                          {c.issuer} · {c.date}
                        </span>
                      </span>
                      <span className="text-muted transition-transform group-hover:translate-x-0.5" aria-hidden>
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-muted">
          <p>© 2026 {profile.name}</p>
          <a href="#top" className="link-draw pb-0.5 hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
