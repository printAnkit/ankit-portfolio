import AndroidSection from "@/components/AndroidSection";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LokaciSection from "@/components/LokaciSection";
import PredictSection from "@/components/PredictSection";
import StackSection from "@/components/StackSection";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <PredictSection />
        <AndroidSection />
        <LokaciSection />
        <ExperienceSection />
        <StackSection />
        <ContactSection />
      </main>
    </>
  );
}
