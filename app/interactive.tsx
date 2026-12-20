"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";

// Release asset names come from grom's .github/workflows/release.yml; /latest/download/ always points at the newest tag.
const REPO = "https://github.com/reivering/grom";
const BASE = `${REPO}/releases/latest/download/`;

type Os = { name: string; file: string | null; note: string };

function detectOs(ua: string, touchPoints: number): Os | null {
  if (/Android/i.test(ua)) return { name: "Android", file: "grom-android.apk", note: "Allow installing from unknown sources when asked." };
  // iPadOS reports itself as a Mac, so touch support tells them apart.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1))
    return { name: "iPhone", file: null, note: "Add it to your Home Screen from Safari. No download needed." };
  if (/Macintosh|Mac OS X/i.test(ua)) return { name: "Mac", file: "grom-desktop-macos-universal.zip", note: "Apple Silicon and Intel. First launch: right-click Grom.app → Open." };
  if (/Windows/i.test(ua)) return { name: "Windows", file: "grom-desktop-windows-x86_64.exe", note: "If SmartScreen warns you, click More info → Run anyway." };
  if (/Linux|X11/i.test(ua)) return { name: "Linux", file: "grom-desktop-linux-x86_64.tar.gz", note: "x86_64 · extract and run ./grom-desktop (needs WebKitGTK 4.1)." };
  return null;
}

function useOs() {
  const [os, setOs] = useState<Os | null>(null);
  useEffect(() => setOs(detectOs(navigator.userAgent, navigator.maxTouchPoints)), []);
  return os;
}

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Full-width bar at the top; a floating rounded pill once the page scrolls. */
export function Nav({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return <nav className={scrolled ? "scrolled" : undefined}>{children}</nav>;
}

/** Fades and un-blurs every .r element as it scrolls into view. */
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>(".r").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}

export function DownloadCta() {
  const os = useOs();
  const href = !os ? "#download" : os.file ? BASE + os.file : "#iphone";
  const label = !os ? "Download Grom" : os.file ? `Download for ${os.name}` : "Get Grom on iPhone";
  return (
    <>
      <a className="btn btn-primary" href={href}>{label}</a>
      <p className="note">{os?.note ?? "Free for Windows, Mac, Linux, Android and iPhone."}</p>
    </>
  );
}

const PLATFORMS = [
  { name: "Windows", detail: "64-bit · .exe", href: BASE + "grom-desktop-windows-x86_64.exe", go: "Download →" },
  { name: "Mac", detail: "Apple Silicon & Intel", href: BASE + "grom-desktop-macos-universal.zip", go: "Download →" },
  { name: "Linux", detail: "x86_64 · .tar.gz", href: BASE + "grom-desktop-linux-x86_64.tar.gz", go: "Download →" },
  { name: "Android", detail: "APK · Android 7+", href: BASE + "grom-android.apk", go: "Download →" },
  { name: "iPhone", title: "iPhone & iPad", detail: "Add to Home Screen", href: "#iphone", go: "How to install →" },
];

export function Platforms() {
  const os = useOs();
  return (
    <div className="platforms">
      {PLATFORMS.map((p) => (
        <a key={p.name} className="platform r" data-you={os?.name === p.name || undefined} href={p.href}>
          <h3>{p.title ?? p.name}</h3>
          <small>{p.detail}</small>
          <span className="go">{p.go}</span>
        </a>
      ))}
    </div>
  );
}

/** Types a search, pauses, deletes it, repeats. */
export function TypedSearch({ query }: { query: string }) {
  const [text, setText] = useState(query);
  useEffect(() => {
    if (reducedMotion()) return;
    let n = 0, dir = 1;
    const id = setInterval(() => {
      n += dir;
      if (n > query.length + 12) dir = -1;
      if (n <= 0) dir = 1;
      setText(query.slice(0, Math.max(0, Math.min(n, query.length))));
    }, 140);
    return () => clearInterval(id);
  }, [query]);
  return <span>{text}</span>;
}

/** Steps through the lines like synced lyrics. */
export function Lyrics({ lines }: { lines: string[] }) {
  const [k, setK] = useState(2);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    setK(0);
    const id = setInterval(() => setK((i) => (i + 1) % (lines.length - 1)), 2200);
    return () => clearInterval(id);
  }, [lines.length]);
  // Measure the line's real position: long lines wrap on phones.
  useLayoutEffect(() => {
    const ol = list.current;
    const li = ol?.children[k] as HTMLElement | undefined;
    if (ol && li) ol.style.transform = `translateY(${120 - li.offsetTop}px)`;
  }, [k]);
  return (
    <div className="lyrics">
      <ol ref={list}>
        {lines.map((l, i) => <li key={i} className={i === k ? "on" : undefined}>{l}</li>)}
      </ol>
    </div>
  );
}

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="cmd">
      <code>{command}</code>
      <button
        className="copy"
        onClick={async () => {
          await navigator.clipboard.writeText(command);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

/** Sends iPhone users to their own Grom server in Safari, where they can Add to Home Screen. */
export function ServerForm() {
  const [value, setValue] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    location.href = /^https?:\/\//i.test(v) ? v : `http://${v}`;
  };
  return (
    <form onSubmit={submit}>
      <input
        type="text" inputMode="url" autoCapitalize="off" autoCorrect="off" spellCheck={false}
        placeholder="e.g. 192.168.0.15:3002" aria-label="Grom server address" required
        value={value} onChange={(e) => setValue(e.target.value)}
      />
      <button className="btn btn-primary" type="submit">Open</button>
    </form>
  );
}
