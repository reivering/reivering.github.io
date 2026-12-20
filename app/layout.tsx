import type { Metadata } from "next";
import { DM_Sans, Fragment_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm-sans" });
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-host-grotesk" });
const fragmentMono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-fragment-mono" });

// Absolute URL for link previews (og:image). Change it if the site moves to its own domain.
const siteUrl = "https://reivering.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Grom · Your music. Your server.",
  description: "A fast, OLED-black music player you host yourself. For Windows, Mac, Linux, Android and iPhone.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Grom · Your music. Your server.",
    description: "A fast, OLED-black music player you host yourself. Open source.",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${hostGrotesk.variable} ${fragmentMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide reveal-on-scroll elements only when JS runs, so the page still shows without it. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
