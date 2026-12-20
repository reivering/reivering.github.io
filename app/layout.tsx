import type { Metadata } from "next";
import { DM_Sans, Fragment_Mono, Host_Grotesk } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm-sans" });
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-host-grotesk" });
const fragmentMono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-fragment-mono" });

// shortcut: hard-coded site URL for link previews; change it to your domain once the site is hosted.
const siteUrl = "https://grom.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Grom · Your music. Your server.",
  description: "Fast, OLED-black, self-hosted music streaming for Windows, Mac, Linux, Android and iPhone.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Grom · Your music. Your server.",
    description: "Fast, OLED-black, self-hosted music streaming. Open source.",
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
