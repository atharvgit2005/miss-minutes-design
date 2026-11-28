import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./website.css";

const REPO = "https://github.com/atharvgit2005/minutes-assistant";
const RELEASES = `${REPO}/releases/latest`;
const ZIP = "/minutes-assistant.zip";
const WEB_APP = "#/app";

const Character3D = lazy(() => import("./Character3D"));

type OS = "mac" | "windows" | "android" | "other";
type Glyph =
  | "apple"
  | "windows"
  | "phone"
  | "android"
  | "globe"
  | "code"
  | "arrow"
  | "download"
  | "check"
  | "bolt"
  | "github"
  | "x";

function G({ name, size = 18 }: { name: Glyph; size?: number }) {
  const filled: Partial<Record<Glyph, React.ReactNode>> = {
    apple: (
      <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.7ZM14.1 5.5c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
    ),
    windows: (
      <path d="M3 5.5 10.5 4.5V11.5H3ZM11.5 4.3 21 3V11.5H11.5ZM3 12.5H10.5V19.5L3 18.5ZM11.5 12.5H21V21L11.5 19.7Z" />
    ),
    android: (
      <path d="M6 10h12v8a1.5 1.5 0 0 1-1.5 1.5H15V22h-2v-2.5h-2V22H9v-2.5H7.5A1.5 1.5 0 0 1 6 18Zm0-1a6 6 0 0 1 3-4.6L8 2.8l.8-.5 1 1.6a6 6 0 0 1 4.4 0l1-1.6.8.5-1 1.6A6 6 0 0 1 18 9Zm3.5-2.5a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm5 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM3 10h2v6H3Zm16 0h2v6h-2Z" />
    ),
    github: (
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
    ),
  };
  const stroked: Partial<Record<Glyph, React.ReactNode>> = {
    phone: (
      <>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M10.5 18.5h3" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />
      </>
    ),
    code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    download: <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />,
    check: <path d="m5 12 4.5 4.5L19 7" />,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
  };
  const isFilled = name in filled;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isFilled ? filled[name] : stroked[name]}
    </svg>
  );
}

function detectOS(): OS {
  const ua = navigator.userAgent;
  // Phones and tablets other than Android get the generic web option.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1))
    return "other";
  if (/Android/i.test(ua)) return "android";
  if (/Mac/i.test(ua)) return "mac";
  if (/Win/i.test(ua)) return "windows";
  return "other";
}

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

function useInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as InstallPrompt);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  const install = async () => {
    if (!prompt) return false;
    await prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setPrompt(null);
    return true;
  };
  return { canPrompt: !!prompt, installed, install };
}

/* Shared tilt: writes pointer position into CSS vars for 3D transforms. */
function useTilt<T extends HTMLElement>(strength = 1) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-y * 14 * strength).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 18 * strength).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return ref;
}

function Tilt({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useTilt<HTMLDivElement>(0.8);
  return (
    <div ref={ref} className={`s-tilt ${className}`}>
      <div className="s-tilt-inner">
        {children}
        <span className="s-glare" aria-hidden="true" />
      </div>
    </div>
  );
}

function Cube({ className = "" }: { className?: string }) {
  return (
    <div className={`s-cube ${className}`} aria-hidden="true">
      {["front", "back", "left", "right", "top", "bottom"].map((f) => (
        <span key={f} className={f} />
      ))}
    </div>
  );
}

function Hero({ os, onDownload }: { os: OS; onDownload: () => void }) {
  const ref = useTilt<HTMLDivElement>(1);
  const label = {
    mac: "macOS",
    windows: "Windows",
    android: "Android",
    other: "your device",
  }[os];
  return (
    <section className="s-hero" id="top">
      <div className="s-hero-copy">
        <span className="s-eyebrow">
          <span className="s-live" /> v1.0 — now available on every platform
        </span>
        <h1>
          Why wait for a download?
          <span> Minutes is already on time.</span>
        </h1>
        <p>
          The personal AI companion that plans your day, guards your focus and remembers what
          matters. Open it in your browser in under a second, or install it on Mac, Windows and
          Android when you're ready.
        </p>
        <div className="s-hero-cta">
          <a className="s-btn primary" href={WEB_APP}>
            <G name="bolt" /> Launch instantly — no install
          </a>
          <button className="s-btn ghost" onClick={onDownload}>
            <G name="download" /> Download for {label}
          </button>
        </div>
        <dl className="s-hero-stats">
          <div>
            <dt>0.8s</dt>
            <dd>to first launch</dd>
          </div>
          <div>
            <dt>0 MB</dt>
            <dd>to get started</dd>
          </div>
          <div>
            <dt>4</dt>
            <dd>platforms supported</dd>
          </div>
        </dl>
      </div>
      <div className="s-hero-stage" ref={ref}>
        <div className="s-stage-inner back" aria-hidden="true">
          <div className="s-orbit one">
            <i />
          </div>
          <div className="s-orbit two">
            <i />
          </div>
          <span className="s-halo" />
        </div>
        <div className="s-character">
          <Suspense fallback={<span className="s-character-loading" aria-hidden="true" />}>
            <Character3D />
          </Suspense>
          <span className="s-character-hint mono">Click her</span>
        </div>
        <div className="s-stage-inner front">
          <Cube className="hero-cube" />
          <span className="s-sphere small" aria-hidden="true" />
          <div className="s-chip c1">
            <span className="dot" /> Focus block started
            <small>Deep work · 50 min</small>
          </div>
          <div className="s-chip c2">
            <G name="check" size={14} /> 3 tasks rescheduled
            <small>Timeline stable</small>
          </div>
          <div className="s-chip c3">
            <span className="mono">"Running late again, sweetie?"</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const platforms: { icon: Glyph; name: string }[] = [
  { icon: "apple", name: "macOS" },
  { icon: "windows", name: "Windows" },
  { icon: "android", name: "Android" },
  { icon: "globe", name: "Any browser" },
  { icon: "code", name: "Open source" },
];

function PlatformStrip() {
  const row = [...platforms, ...platforms, ...platforms];
  return (
    <div className="s-strip" aria-label="Supported platforms">
      <div className="s-strip-track">
        {row.map((p, i) => (
          <span key={i}>
            <G name={p.icon} size={20} /> {p.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function WhyWait() {
  const steps = [
    ["Find the right installer", "2 min"],
    ["Download 180 MB package", "4 min"],
    ["Approve security prompts", "1 min"],
    ["Click through the wizard", "3 min"],
    ["Restart, then update", "5 min"],
  ];
  return (
    <section className="s-why" id="why">
      <div className="s-section-head light">
        <span className="s-eyebrow dark">Why wait the hassle</span>
        <h2>
          Fifteen minutes to install a time-saving app? <em>We fixed that.</em>
        </h2>
        <p>
          Minutes runs straight from your browser — the same app, the same data, the same companion.
          Install it later in one click if you want it in your dock, taskbar or home screen.
        </p>
      </div>
      <div className="s-compare">
        <Tilt className="s-compare-card old">
          <header>
            <span>The usual way</span>
            <b>~15 min</b>
          </header>
          <ol>
            {steps.map(([t, d]) => (
              <li key={t}>
                <G name="x" size={14} />
                <span>{t}</span>
                <small>{d}</small>
              </li>
            ))}
          </ol>
          <div className="s-bar">
            <i style={{ width: "100%" }} />
          </div>
        </Tilt>
        <Tilt className="s-compare-card new">
          <header>
            <span>The Minutes way</span>
            <b>0.8 sec</b>
          </header>
          <ol>
            <li>
              <G name="check" size={14} />
              <span>Click "Launch instantly"</span>
              <small>0.8 s</small>
            </li>
          </ol>
          <p className="s-done">That's it. You're in. Your timeline is already loading.</p>
          <div className="s-bar">
            <i style={{ width: "6%" }} />
          </div>
          <a className="s-btn primary" href={WEB_APP}>
            <G name="bolt" /> Try it now
          </a>
        </Tilt>
      </div>
      <ul className="s-why-points">
        <li>
          <b>Always the latest version</b>
          <span>No update pop-ups. Every visit is the newest build.</span>
        </li>
        <li>
          <b>Works on locked-down machines</b>
          <span>No admin rights or IT tickets required.</span>
        </li>
        <li>
          <b>Install whenever you like</b>
          <span>Add it to your dock or home screen in one tap.</span>
        </li>
      </ul>
    </section>
  );
}

function Devices() {
  const ref = useTilt<HTMLDivElement>(0.7);
  return (
    <section className="s-devices">
      <div className="s-section-head">
        <span className="s-eyebrow">One companion, every screen</span>
        <h2>Your day follows you from desk to pocket.</h2>
      </div>
      <div className="s-device-stage" ref={ref}>
        <div className="s-device-inner">
          <div className="s-laptop">
            <div className="s-laptop-lid">
              <div className="s-screen">
                <aside>
                  <b className="logo" />
                  {Array.from({ length: 5 }, (_, i) => (
                    <i key={i} className={i === 0 ? "on" : ""} />
                  ))}
                </aside>
                <div className="s-screen-main">
                  <div className="s-mini-head">
                    <span>Control Room</span>
                    <em>10:11 AM</em>
                  </div>
                  <div className="s-mini-grid">
                    <div className="s-mini-card hero">
                      <span className="s-mini-clock" />
                      <div>
                        <small>NEXT UP</small>
                        <b>Design review</b>
                        <i />
                      </div>
                    </div>
                    <div className="s-mini-card">
                      <small>FOCUS</small>
                      <b>4h 12m</b>
                      <div className="s-mini-bars">
                        {[40, 70, 55, 90, 65, 80, 45].map((h, i) => (
                          <i key={i} style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="s-mini-card wide">
                      <small>TIME STREAM</small>
                      {["Standup", "Deep work", "Gym"].map((t, i) => (
                        <div className="s-mini-row" key={t}>
                          <i className={i === 1 ? "on" : ""} />
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="s-laptop-base" />
          </div>
          <div className="s-phone">
            <div className="s-phone-screen">
              <span className="s-notch" />
              <div className="s-phone-head">
                <span className="s-mini-clock sm" /> Minutes
              </div>
              <div className="s-bubble them">Morning! Your 9:30 moved to 11.</div>
              <div className="s-bubble me">Thanks, block focus till then</div>
              <div className="s-bubble them">Done. Notifications muted for 90 min.</div>
              <div className="s-phone-input">
                <span>Ask Minutes…</span>
                <i />
              </div>
            </div>
          </div>
          <Cube className="device-cube" />
          <span className="s-sphere device" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    k: "01",
    title: "Control Room",
    body: "A living dashboard with an animated clock companion that reacts to your schedule, mood and focus.",
    cls: "big",
  },
  {
    k: "02",
    title: "Time Stream",
    body: "Drag-free timeline that re-plans itself when meetings slip.",
    cls: "",
  },
  {
    k: "03",
    title: "Memory Vault",
    body: "Behavioural insights and a searchable log of everything you've done.",
    cls: "",
  },
  {
    k: "04",
    title: "Minutes Chat",
    body: "Talk or type. Minutes schedules, reminds and nudges in plain language.",
    cls: "",
  },
  {
    k: "05",
    title: "System Link",
    body: "Connect devices and automations so your desk, phone and calendar stay in sync.",
    cls: "wide",
  },
];

function Features() {
  return (
    <section className="s-features" id="features">
      <div className="s-section-head">
        <span className="s-eyebrow">Five rooms. One timeline.</span>
        <h2>Everything you need to stay on schedule — and nothing you don't.</h2>
      </div>
      <div className="s-bento">
        {features.map((f) => (
          <Tilt key={f.k} className={`s-feature ${f.cls}`}>
            <span className="s-feature-k">{f.k}</span>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <span className={`s-feature-art a${f.k}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

type Platform = {
  id: OS | "web" | "source";
  icon: Glyph;
  name: string;
  req: string;
  steps: string[];
  links: { label: string; href: string; download?: boolean; external?: boolean }[];
  install?: boolean;
};

const downloads: Platform[] = [
  {
    id: "mac",
    icon: "apple",
    name: "macOS",
    req: "macOS 13 Ventura or later · Apple silicon & Intel",
    install: true,
    steps: [
      "Open Minutes in Safari",
      "Choose File → Add to Dock",
      "Launch it from your Dock like any app",
    ],
    links: [
      { label: "Open in Safari", href: WEB_APP },
      { label: "GitHub release", href: RELEASES, external: true },
    ],
  },
  {
    id: "windows",
    icon: "windows",
    name: "Windows",
    req: "Windows 10 / 11 · Edge or Chrome",
    install: true,
    steps: [
      "Open Minutes in Edge or Chrome",
      "Click the install icon in the address bar",
      "Pin it to Start or the taskbar",
    ],
    links: [
      { label: "Open in browser", href: WEB_APP },
      { label: "GitHub release", href: RELEASES, external: true },
    ],
  },
  {
    id: "android",
    icon: "android",
    name: "Android",
    req: "Android 9 or later · Chrome",
    install: true,
    steps: ["Open Minutes in Chrome", "Tap ⋮ then Install app", "Find Minutes in your app drawer"],
    links: [{ label: "Open on Android", href: WEB_APP }],
  },
  {
    id: "web",
    icon: "globe",
    name: "Web app",
    req: "Any modern browser · nothing to install",
    steps: ["Click Launch", "Start planning", "That's genuinely it"],
    links: [{ label: "Launch web app", href: WEB_APP }],
  },
  {
    id: "source",
    icon: "code",
    name: "Source code",
    req: "React + Vite · Node 20+ · pnpm",
    steps: [
      "Download the zip or clone the repo",
      "Run pnpm install",
      "Run pnpm dev and open localhost",
    ],
    links: [
      { label: "Download .zip", href: ZIP, download: true },
      { label: "View on GitHub", href: REPO, external: true },
    ],
  },
];

function Downloads({
  os,
  canPrompt,
  installed,
  onInstall,
}: {
  os: OS;
  canPrompt: boolean;
  installed: boolean;
  onInstall: () => void;
}) {
  const appUrl = `${window.location.origin}${window.location.pathname}${WEB_APP}`;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=0&color=0d0d0d&bgcolor=ffffff&data=${encodeURIComponent(appUrl)}`;
  return (
    <section className="s-downloads" id="download">
      <div className="s-section-head">
        <span className="s-eyebrow">Download</span>
        <h2>Pick your platform. Every link, right here.</h2>
        <p>
          {os !== "other" && <>We've highlighted the best option for your device. </>}
          Each install is a lightweight shell around the same Minutes you can open in the browser
          right now.
        </p>
      </div>
      <div className="s-dl-grid">
        {downloads.map((p) => {
          const recommended = p.id === os;
          return (
            <Tilt key={p.id} className={`s-dl ${recommended ? "rec" : ""}`}>
              {recommended && <span className="s-rec">Recommended for you</span>}
              <div className="s-dl-icon">
                <G name={p.icon} size={26} />
              </div>
              <h3>{p.name}</h3>
              <p className="s-req">{p.req}</p>
              <ol className="s-steps">
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <div className="s-dl-actions">
                {p.install && (recommended || os === "other") && (canPrompt || installed) && (
                  <button className="s-btn primary sm" onClick={onInstall} disabled={installed}>
                    <G name={installed ? "check" : "download"} size={16} />
                    {installed ? "Installed" : "Install now"}
                  </button>
                )}
                {p.links.map((l, i) => (
                  <a
                    key={l.label}
                    className={`s-btn sm ${i === 0 && !(p.install && canPrompt && recommended) ? "dark" : "ghost"}`}
                    href={l.href}
                    {...(l.download ? { download: "minutes-assistant.zip" } : {})}
                    {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {l.external ? (
                      <G name="github" size={15} />
                    ) : l.download ? (
                      <G name="download" size={15} />
                    ) : (
                      <G name="arrow" size={15} />
                    )}
                    {l.label}
                  </a>
                ))}
              </div>
            </Tilt>
          );
        })}
      </div>
      <div className="s-qr">
        <div className="s-qr-code">
          <img
            src={qr}
            alt="QR code that opens Minutes on your phone"
            width={132}
            height={132}
            loading="lazy"
          />
        </div>
        <div>
          <span className="s-eyebrow">On your computer?</span>
          <h3>Scan to open Minutes on your Android phone.</h3>
          <p>
            Point your camera at the code, then tap ⋮ → Install app in Chrome. Your phone will be
            ready in seconds.
          </p>
          <code>{appUrl}</code>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  [
    "Do I need to download anything to use Minutes?",
    "No. Minutes runs fully in your browser — click Launch and you're in. Installing is optional and just gives you a dock, taskbar or home-screen icon.",
  ],
  [
    "Is the installed version different from the web app?",
    "It's the same app in its own window, without browser tabs or toolbars, so it feels native and launches from your dock or home screen.",
  ],
  [
    "How do I install on macOS or Windows?",
    "On macOS, open Minutes in Safari and choose File → Add to Dock. On Windows, open it in Edge or Chrome and click the install icon in the address bar. The Install now button above does this for you in supported browsers.",
  ],
  [
    "How do I get it on my phone?",
    "Minutes is available on Android today. Scan the QR code or open the link on your phone, then tap ⋮ → Install app in Chrome. It appears in your app drawer like any other app.",
  ],
  [
    "Is Minutes open source?",
    "Yes. Download the source zip or browse the repository on GitHub, then run it locally with pnpm.",
  ],
];

function Faq() {
  return (
    <section className="s-faq" id="faq">
      <div className="s-section-head">
        <span className="s-eyebrow">Questions</span>
        <h2>Good questions, quick answers.</h2>
      </div>
      <div className="s-faq-list">
        {faqs.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              {q}
              <span aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Website() {
  const [os] = useState<OS>(() => detectOS());
  const { canPrompt, installed, install } = useInstall();
  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    document.title = "Minutes — Your personal AI companion";
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 5200);
    return () => clearTimeout(id);
  }, [toast]);

  const hint: Record<OS, string> = {
    mac: "In Safari choose File → Add to Dock, or click the install icon in Chrome's address bar.",
    windows: "Click the install icon in the Edge or Chrome address bar to add Minutes to Start.",
    android: "Tap ⋮ in Chrome, then Install app.",
    other: "Use your browser's Install app option, or open Minutes in Chrome or Edge.",
  };

  const onInstall = async () => {
    const prompted = await install();
    if (!prompted) setToast(hint[os]);
  };

  const onDownload = async () => {
    if (canPrompt) {
      await install();
      return;
    }
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      <div className="s-bg" aria-hidden="true">
        <span className="b1" />
        <span className="b2" />
        <span className="grid" />
      </div>
      <header className={`s-nav ${scrolled ? "scrolled" : ""}`}>
        <a className="s-logo" href="#top" onClick={go("top")}>
          <span className="s-logo-mark" />
          Minutes
        </a>
        <nav>
          <a href="#features" onClick={go("features")}>
            Features
          </a>
          <a href="#why" onClick={go("why")}>
            Why wait
          </a>
          <a href="#download" onClick={go("download")}>
            Download
          </a>
          <a href="#faq" onClick={go("faq")}>
            FAQ
          </a>
        </nav>
        <div className="s-nav-cta">
          <a
            className="s-icon-link"
            href={REPO}
            target="_blank"
            rel="noreferrer"
            aria-label="Minutes on GitHub"
          >
            <G name="github" size={19} />
          </a>
          <a className="s-btn dark sm" href={WEB_APP}>
            Open app <G name="arrow" size={15} />
          </a>
        </div>
      </header>

      <main>
        <Hero os={os} onDownload={onDownload} />
        <PlatformStrip />
        <Features />
        <WhyWait />
        <Devices />
        <Downloads os={os} canPrompt={canPrompt} installed={installed} onInstall={onInstall} />
        <Faq />
        <section className="s-final">
          <Tilt className="s-final-card">
            <Cube className="final-cube" />
            <span className="s-sphere final" aria-hidden="true" />
            <span className="s-eyebrow dark">Your timeline is waiting</span>
            <h2>Stop waiting. Start Minutes.</h2>
            <p>One click and your day is organised. No installer, no account wall, no fuss.</p>
            <div className="s-hero-cta center">
              <a className="s-btn primary" href={WEB_APP}>
                <G name="bolt" /> Launch Minutes
              </a>
              <a className="s-btn light" href="#download" onClick={go("download")}>
                <G name="download" /> All downloads
              </a>
            </div>
          </Tilt>
        </section>
      </main>

      <footer className="s-footer">
        <div className="s-footer-brand">
          <a className="s-logo" href="#top" onClick={go("top")}>
            <span className="s-logo-mark" />
            Minutes
          </a>
          <p>A personal companion that keeps your timeline intact.</p>
        </div>
        <div className="s-footer-cols">
          <div>
            <b>Get Minutes</b>
            <a href={WEB_APP}>Web app</a>
            <a href="#download" onClick={go("download")}>
              macOS
            </a>
            <a href="#download" onClick={go("download")}>
              Windows
            </a>
            <a href="#download" onClick={go("download")}>
              Android
            </a>
          </div>
          <div>
            <b>Developers</b>
            <a href={REPO} target="_blank" rel="noreferrer">
              GitHub repository
            </a>
            <a href={RELEASES} target="_blank" rel="noreferrer">
              Releases
            </a>
            <a href={ZIP} download="minutes-assistant.zip">
              Source .zip
            </a>
          </div>
          <div>
            <b>Explore</b>
            <a href="#features" onClick={go("features")}>
              Features
            </a>
            <a href="#why" onClick={go("why")}>
              Why wait
            </a>
            <a href="#faq" onClick={go("faq")}>
              FAQ
            </a>
          </div>
        </div>
        <div className="s-footer-base">
          <span>© {new Date().getFullYear()} Minutes</span>
          <span className="mono">ALL TIMELINES NOMINAL</span>
        </div>
      </footer>

      {toast && (
        <div className="s-toast" role="status">
          <G name="download" size={16} />
          <span>{toast}</span>
          <button onClick={() => setToast(null)} aria-label="Dismiss">
            <G name="x" size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
