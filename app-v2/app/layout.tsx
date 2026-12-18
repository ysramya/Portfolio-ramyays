import type { Metadata } from "next";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AskRamya from "@/components/AskRamya";
import Analytics from "@/components/Analytics";
import MotionReady from "@/components/MotionReady";
import GoldCursorTrail from "@/components/GoldCursorTrail";
import PageRibbon from "@/components/PageRibbon";
import NextProjectFab from "@/components/case-study/NextProjectFab";
import "./globals.css";

/* Two families, no third — see design-system.md §2.
   Prata carries every piece of display type (logo, H1, H2, card titles) at a
   single weight; the system explicitly forbids bolding it, so weight comes
   from size alone. DM Sans covers body, nav, labels, buttons and meta at
   300/400/500. */
/* Self-hosted (latin subset) so neither dev nor the Vercel build has to
   download fonts, which was failing intermittently. */
const prata = localFont({
  src: "./fonts/Prata-Regular.woff2",
  variable: "--font-prata",
  weight: "400",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/Caveat-Medium.woff2",
  variable: "--font-hand",
  weight: "500",
  display: "swap",
});

const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans-Variable.woff2",
  variable: "--font-dm-sans",
  weight: "300 600",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramya Yerramilli | UX & Product Designer",
  description:
    "UX and Product Designer with an MS in Human-Computer Interaction. I research how AI design shapes user trust, and turn it into products, from dark-pattern detection tools to working AI prototypes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${prata.variable} ${bricolage.variable} ${inter.variable} ${dmSans.variable} ${caveat.variable}`}
      // The stylesheet turns on smooth scrolling for in-page links. This tells
      // Next to switch it off during route changes, so opening a page starts at
      // the top instead of visibly scrolling up from where the last one was.
      data-scroll-behavior="smooth"
    >
      {/* suppressHydrationWarning: browser extensions (e.g. Dashlane) inject
          attributes like cz-shortcut-listen onto <body> after the server
          render, which otherwise trips React's hydration mismatch warning. */}
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <PageRibbon />
        <Nav />
        <NextProjectFab />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <GoldCursorTrail />
        <AskRamya />
        <Analytics />
        <MotionReady />
      </body>
    </html>
  );
}
