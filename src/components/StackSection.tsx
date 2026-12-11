import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiAndroid,
  SiDrizzle,
  SiExpress,
  SiFirebase,
  SiGooglegemini,
  SiJetpackcompose,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPm2,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiResend,
  SiSupabase,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
  SiWhatsapp,
} from "react-icons/si";
import { SectionLabel } from "./Buttons";

type Tool = { name: string; Icon: IconType; color: string };

const groups: { title: string; tools: Tool[] }[] = [
  {
    title: "Web",
    tools: [
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
      { name: "React", Icon: SiReact, color: "#0A7EA4" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Turborepo", Icon: SiTurborepo, color: "#EF4444" },
    ],
  },
  {
    title: "Backend",
    tools: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", Icon: SiExpress, color: "#000000" },
      { name: "Redis + BullMQ", Icon: SiRedis, color: "#DC382D" },
    ],
  },
  {
    title: "Data",
    tools: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
      { name: "Drizzle ORM", Icon: SiDrizzle, color: "#3F6B00" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    title: "Mobile",
    tools: [
      { name: "Kotlin", Icon: SiKotlin, color: "#7F52FF" },
      { name: "Jetpack Compose", Icon: SiJetpackcompose, color: "#4285F4" },
      { name: "Android", Icon: SiAndroid, color: "#3DDC84" },
      { name: "Firebase", Icon: SiFirebase, color: "#DD2C00" },
    ],
  },
  {
    title: "Cloud",
    tools: [
      { name: "AWS EC2 + S3", Icon: FaAws, color: "#FF9900" },
      { name: "Nginx", Icon: SiNginx, color: "#009639" },
      { name: "PM2", Icon: SiPm2, color: "#2B037A" },
    ],
  },
  {
    title: "APIs",
    tools: [
      { name: "WhatsApp Cloud API", Icon: SiWhatsapp, color: "#25D366" },
      { name: "Resend", Icon: SiResend, color: "#000000" },
      { name: "Gemini", Icon: SiGooglegemini, color: "#8E75B2" },
      { name: "OpenAI", Icon: RiOpenaiFill, color: "#000000" },
    ],
  },
];

export default function StackSection() {
  return (
    <section id="stack" className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <SectionLabel index="05">Stack</SectionLabel>
        <h2 className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] sm:text-5xl">The tools I use every day.</h2>

        <div className="mt-12 border-t border-ink/80">
          {groups.map((g) => (
            <div key={g.title} className="grid gap-4 border-b border-line py-6 md:grid-cols-[200px_1fr] md:items-center md:gap-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{g.title}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {g.tools.map(({ name, Icon, color }) => (
                  <li
                    key={name}
                    className="flex min-h-11 items-center gap-2.5 rounded-[6px] border border-line bg-paper px-3.5 text-[15px] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon style={{ color }} className="h-[18px] w-[18px]" aria-hidden />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
