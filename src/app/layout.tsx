import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Newsreader({
  variable: "--font-serif-src",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const sans = Inter({ variable: "--font-sans-src", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-src", subsets: ["latin"] });

const title = "Ankit Gaur | Software Engineer";
const description =
  "Ankit Gaur, software engineer in Ghaziabad, India. Builds products end to end: database design, APIs, interfaces, Android apps and AWS deployment. Open to collaborations, freelance work and full-time roles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Ankit Gaur",
  authors: [{ name: "Ankit Gaur", url: siteUrl }],
  creator: "Ankit Gaur",
  keywords: [
    "Ankit Gaur",
    "Software Engineer",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Kotlin",
    "Android",
    "AWS",
    "Ghaziabad",
    "Noida",
    "Freelance developer",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Ankit Gaur",
    title,
    description,
    locale: "en_IN",
    firstName: "Ankit",
    lastName: "Gaur",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body className="min-h-full bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
