"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { href: "#work", label: "Work" },
  { href: "#mobile", label: "Mobile" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Every section on the page counts, so the tab goes dark again in
    // sections that have no tab (Lokaci, Contact).
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = `#${s.id}`;
      // At the very bottom the last section wins even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && sections.length) {
        current = `#${sections[sections.length - 1].id}`;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-line/80 bg-paper/90 shadow-[0_8px_30px_-20px_rgb(23_22_15/0.35)] backdrop-blur-md"
          : "border-transparent bg-paper/0"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-6">
        <a href="#top" className="group flex items-center gap-3.5" aria-label="Ankit Gaur, back to top">
          <span className="font-serif text-[22px] font-medium tracking-tight">
            Ankit Gaur<span className="text-green transition-colors group-hover:text-ink">.</span>
          </span>
          <span className="h-5 w-px bg-line" aria-hidden />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Software Engineer</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line/80 bg-paper/70 p-1 text-[14px]">
            {links.map((l) => {
              const on = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={on ? "true" : undefined}
                    className={`block rounded-full px-4 py-1.5 transition-colors duration-200 ${
                      on ? "bg-ink text-paper" : "text-ink-soft hover:bg-ink/[0.05] hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download={profile.resumeName}
            className="link-draw hidden pb-0.5 text-sm text-ink-soft hover:text-ink sm:inline"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="ml-3 hidden min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper transition-all hover:-translate-y-px hover:bg-green active:translate-y-0 sm:inline-flex"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6fd39b] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6fd39b]" />
            </span>
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-4 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <ul className="mx-auto max-w-[1200px] px-6 pb-6 pt-2">
            {[...links, { href: "#contact", label: "Contact" }].map((l) => (
              <li key={l.href} className="border-b border-line/70">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? undefined : -1}
                  className="flex items-center justify-between py-3.5 font-serif text-2xl"
                >
                  {l.label}
                  <span className="text-base text-muted" aria-hidden>
                    →
                  </span>
                </a>
              </li>
            ))}
            <li className="mt-5 flex flex-wrap gap-3 text-sm">
              <a
                href={profile.phoneHref}
                tabIndex={open ? undefined : -1}
                className="rounded-full border border-line px-4 py-2.5"
              >
                {profile.phone}
              </a>
              <a
                href={profile.resume}
                download={profile.resumeName}
                tabIndex={open ? undefined : -1}
                className="rounded-full border border-line px-4 py-2.5"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
