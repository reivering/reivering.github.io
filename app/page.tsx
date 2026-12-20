import { CopyCommand, DownloadCta, Lyrics, Nav, Platforms, Reveal, ServerForm, TypedSearch } from "./interactive";

const REPO = "https://github.com/reivering/grom";

// Made-up songs for the search demo.
const SONGS = [
  { title: "Midnight Static", album: "Neon Rooms", time: "3:42", art: "#3a3a3a,#111", playing: true },
  { title: "Glass Weather", album: "Neon Rooms", time: "4:05", art: "#555,#1a1a1a" },
  { title: "Slow Orbit", album: "Halflife", time: "2:58", art: "#262626,#000" },
  { title: "Paper Moons", album: "Halflife", time: "3:17", art: "#444,#0a0a0a" },
];

// Placeholder lyrics, written for this page.
const LYRICS = [
  "The city hums in black and white",
  "Every window holds a song",
  "I turn it up and lose the night",
  "The radio was right all along",
  "So play it loud, play it slow",
  "Wherever you go",
  "The music comes along",
  "The city hums in black and white",
];

const FEATURES = [
  { title: "Your own files", text: "Play your MP3, FLAC and more. They stay on your device.", icon: <path d="M4 7h6l2 2h8v10H4z" /> },
  { title: "Offline listening", text: "Keep songs on your device and play them with no signal.", icon: <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /> },
  { title: "Synced lyrics", text: "Line-by-line lyrics that follow the music.", icon: <path d="M4 6h16M4 12h10M4 18h13" /> },
  { title: "Song credits", text: "Writers and producers for every track.", icon: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5" /></> },
  { title: "Playlist import", text: "Bring your playlists over from other apps with a link.", icon: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /> },
  { title: "Lock-screen controls", text: "Play, pause and skip from your notification or lock screen.", icon: <><rect x="6" y="3" width="12" height="18" rx="2.5" /><path d="M10 10v4l3.5-2z" /></> },
  { title: "Private by design", text: "Your account and library live on your server, not ours.", icon: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></> },
  { title: "Accounts for everyone", text: "Friends and family get their own library on your server.", icon: <><circle cx="9" cy="9" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5M15 15c2.5-.3 4.8.8 6 3.5" /></> },
];

const IPHONE_STEPS = [
  { title: "Open your server in Safari", text: "The address you set up" },
  { title: "Tap Share", text: "The square with an arrow" },
  { title: "Add to Home Screen", text: "Grom opens like an app" },
];

const stepArt = { display: "grid", placeItems: "center" } as const;

export default function Home() {
  return (
    <>
      <Reveal />
      <Nav>
        <div className="wrap">
          <a className="brand" href="#"><img src="/icon.svg" alt="" />Grom <span className="badge">Beta</span></a>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#download">Download</a>
            <a href="#host">Self-host</a>
            <a href={REPO}>GitHub</a>
            <a className="btn btn-primary btn-sm" href="#download">Download</a>
          </div>
        </div>
      </Nav>

      <main>
        <header className="hero wrap">
          <h1 className="r">Grom<br /><span>Your music. Your server.</span></h1>
          <div className="r"><DownloadCta /></div>
          <div className="window r">
            <div className="window-bar"><i /><i /><i /><span>Grom</span></div>
            <img src="/promo.svg" alt="Grom playing a song: search, now playing and lyrics" width={1200} height={630} />
          </div>
        </header>

        <section id="features" className="wrap">
          <div className="split">
            <div className="r">
              <p className="eyebrow">Search &amp; play</p>
              <h2>Find it fast.<br />Play it instantly.</h2>
              <p className="lead">Search albums, artists and playlists and tap to play. Grom gets what&apos;s on screen ready before you tap, so playback starts the moment you do.</p>
            </div>
            <div className="panel r" aria-hidden="true">
              <div className="search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <TypedSearch query="lowlight" /><span className="caret" />
              </div>
              {SONGS.map((s) => (
                <div key={s.title} className={s.playing ? "row on" : "row"}>
                  <div className="art" style={{ background: `linear-gradient(135deg,${s.art})` }} />
                  <div className="t">
                    <b>{s.playing && <span className="eq"><i /><i /><i /></span>}{s.title}</b>
                    <small>Lowlight · {s.album}</small>
                  </div>
                  <time>{s.time}</time>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap">
          <div className="split flip">
            <div className="r">
              <p className="eyebrow">Lyrics</p>
              <h2>Lyrics that keep up<br />with the song.</h2>
              <p className="lead">Synced lyrics scroll line by line as it plays, full-screen or beside the queue. Tap the credits to see who wrote and produced it.</p>
            </div>
            <div className="panel r" aria-hidden="true"><Lyrics lines={LYRICS} /></div>
          </div>
        </section>

        <section className="wrap">
          <div className="center r">
            <p className="eyebrow">Everything included</p>
            <h2>Built for listening.<br />Nothing else.</h2>
            <p className="lead">No ads, no tracking, no one else&apos;s servers. Just your library, the way you want it.</p>
          </div>
          <div className="grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="card r">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{f.icon}</svg>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="download" className="wrap">
          <div className="center r">
            <p className="eyebrow">Download</p>
            <h2>On every screen you own.</h2>
            <p className="lead">One library, synced everywhere. Pick your device.</p>
          </div>
          <Platforms />
        </section>

        <section id="host" className="wrap">
          <div className="split">
            <div className="r">
              <p className="eyebrow">Self-host</p>
              <h2>Your server.<br />Ten minutes.</h2>
              <p className="lead">
                Grom&apos;s apps connect to a Grom server you run: a spare PC, a home server or a VPS. Reach it over your home network or Tailscale.{" "}
                <a href={`${REPO}/blob/main/SETUP.md`} style={{ color: "#fff", borderBottom: "1px solid var(--border-hover)" }}>Read the setup guide →</a>
              </p>
            </div>
            <div className="cmds r">
              <p className="cmd-label">Get the code</p>
              <CopyCommand command={`git clone ${REPO}.git && cd grom`} />
              <p className="cmd-label">Build and run (needs bun and Rust)</p>
              <CopyCommand command="(cd web && bun install && bun run build) && cd backend && GROM_STATIC_DIR=../web/dist cargo run --release" />
              <p className="cmd-label">Then open http://&lt;your-server&gt;:3002 and create the first account.</p>
            </div>
          </div>
        </section>

        <section id="iphone" className="wrap">
          <div className="split flip">
            <div className="r">
              <p className="eyebrow">iPhone &amp; iPad</p>
              <h2>No App Store.<br />Still an app.</h2>
              <p className="lead">Open your Grom server in Safari, tap <b style={{ color: "#fff" }}>Share → Add to Home Screen</b>, and Grom opens full-screen with its own icon. Enter your server address to start.</p>
              <ServerForm />
            </div>
            <div className="panel r" aria-hidden="true" style={{ maxWidth: 340, justifySelf: "center", width: "100%" }}>
              {IPHONE_STEPS.map((s, i) => {
                const last = i === IPHONE_STEPS.length - 1;
                return (
                  <div key={s.title} className={last ? "row on" : "row"}>
                    <div className="art" style={{ ...stepArt, background: last ? "#fff" : "#1a1a1a", color: last ? "#000" : undefined }}>{i + 1}</div>
                    <div className="t"><b>{s.title}</b><small>{s.text}</small></div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="wrap">
          <div className="closing r">
            <img src="/hero.svg" alt="Grom" width={1200} height={420} />
            <h2 style={{ marginTop: 8 }}>Make it yours.</h2>
            <p className="lead" style={{ margin: "0 auto", padding: "0 24px" }}>Grom is open source under the Apache 2.0 license. Read the code, fork it, send a fix.</p>
            <div className="links">
              <a className="btn btn-primary" href={REPO}>View on GitHub</a>
              <a className="btn btn-ghost" href={`${REPO}/blob/main/SETUP.md`}>Setup guide</a>
              <a className="btn btn-ghost" href={`${REPO}/releases`}>Releases</a>
              <a className="btn btn-ghost" href={`${REPO}/issues`}>Report an issue</a>
            </div>
          </div>
        </div>
      </main>

      <footer>
        <div className="wrap">
          <a className="brand" href="#" style={{ fontSize: 15 }}><img src="/icon.svg" alt="" style={{ width: 20, height: 20 }} />Grom</a>
          <span>Open source · Apache 2.0 · © 2026 Grom</span>
          <a href={REPO}>GitHub</a>
        </div>
        <p className="wrap disclaimer">
          Grom is independent open-source software for running your own music server. It hosts no music and runs no
          service, and is not affiliated with or endorsed by any streaming service. You&apos;re responsible for using it
          in line with the laws and terms that apply where you live.
        </p>
      </footer>
    </>
  );
}
