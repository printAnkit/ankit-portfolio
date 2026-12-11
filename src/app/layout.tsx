import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const serif = Newsreader({
  variable: "--font-serif-src",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const sans = Inter({ variable: "--font-sans-src", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-src", subsets: ["latin"] });

const description =
  "Ankit Gaur, full stack software engineer. Builds products end to end: database design, APIs, interfaces, Android apps and AWS deployment.";

export const metadata: Metadata = {
  title: "Ankit Gaur | Full Stack Software Engineer",
  description,
  openGraph: {
    title: "Ankit Gaur | Full Stack Software Engineer",
    description,
    type: "website",
    images: ["/work/predict-patient.png"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body className="min-h-full bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
