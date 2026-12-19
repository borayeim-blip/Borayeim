import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LINKS, SECTIONS } from "../links";
import { reduced } from "../hooks";
import { startBlackHole } from "../blackhole";
import { startAurora } from "../aurora";

export function Boot() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"run" | "out" | "gone">(reduced() ? "gone" : "run");

  useEffect(() => {
    if (phase !== "run") return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const v = Math.max(0, Math.min((now - t0) / 1600, 1));
      setPct(Math.floor((1 - (1 - v) ** 1.6) * 100));
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (pct < 100) return;
    const a = setTimeout(() => setPhase("out"), 160);
    const b = setTimeout(() => setPhase("gone"), 1000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [pct]);

  // tells the scroll-reveal system it may start animating
  useEffect(() => { if (phase !== "run") document.documentElement.dataset.ready = "1"; }, [phase]);

  if (phase === "gone") return null;
  return (<>
    <div className={phase === "out" ? "boot out" : "boot"} aria-hidden="true">
      <svg className="boot-mark" viewBox="0 0 64 48" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 8 25 24 9 40" stroke="currentColor" />
        <path d="M32 40H55" stroke="var(--cool)" />
      </svg>
      <div className="boot-copy">
        <div className="boot-name">YeimBora<span>.dev</span></div>
        <div className="boot-track"><div style={{ width: `${pct}%` }} /></div>
        <div className="boot-status">
          <span>{pct === 100 ? "Ready" : "Loading portfolio"}</span>
          <span>{pct}%</span>
        </div>
      </div>
    </div>
    <BlackHole />
  </>);
}

export function Sky() {
  const lights = useRef<HTMLCanvasElement>(null);
  const stars = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => startAurora(lights.current!, stars.current!, motion.matches);
    let stop = start();
    const change = () => { stop(); stop = start(); };
    motion.addEventListener("change", change);
    return () => { motion.removeEventListener("change", change); stop(); };
  }, []);
  return (
    <>
      <canvas className="aurora" ref={lights} aria-hidden="true" />
      <canvas className="stars" ref={stars} aria-hidden="true" />
    </>
  );
}

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Header() {
  const [active, setActive] = useState<string>("home");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const b = nav.current?.querySelector<HTMLElement>("button.active");
      if (!b || !nav.current) return;
      nav.current.style.setProperty("--px", `${b.offsetLeft}px`);
      nav.current.style.setProperty("--pw", `${b.offsetWidth}px`);
    };
    place();
    document.fonts?.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [active]);

  const mac = /Mac/i.test(navigator.userAgent);
  return (
    <header className="header">
      <nav ref={nav}>
        <span className="pill" aria-hidden="true" />
        {SECTIONS.map((id) => (
          <button type="button" key={id} className={id === active ? "active" : undefined} onClick={() => go(id)}>
            {id === "home" ? <i className="fa-solid fa-hat-cowboy" aria-label="Home" /> : id}
          </button>
        ))}
        <button type="button" className="kbd" onClick={() => dispatchEvent(new Event("open-palette"))} aria-label="Open command palette">
          {mac ? "⌘K" : "Ctrl K"}
        </button>
      </nav>
    </header>
  );
}

export function ScrollTop() {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const p = path.current!, len = p.getTotalLength();
    p.style.strokeDasharray = `${len} ${len}`;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      p.style.strokeDashoffset = String(len - (max > 0 ? scrollY / max : 0) * len);
      box.current!.classList.toggle("active", scrollY > 100);
    };
    const on = () => { raf ||= requestAnimationFrame(update); };
    addEventListener("scroll", on, { passive: true });
    update();
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div id="progress-btn" ref={box} role="button" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
      <i className="fa-solid fa-hand-point-up" />
      <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
        <path ref={path} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
      </svg>
    </div>
  );
}

interface Item { label: string; id?: string; href?: string }
const ITEMS: Item[] = [
  ...SECTIONS.map((id) => ({ label: `Go to ${id}`, id })),
  ...LINKS.map((l) => ({ label: `Open ${l.name}`, href: l.href })),
];

export function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  useEffect(() => {
    const show = () => { setQ(""); setSel(0); setOpen(true); };
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open ? setOpen(false) : show(); }
      else if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", key);
    addEventListener("open-palette", show);
    return () => { removeEventListener("keydown", key); removeEventListener("open-palette", show); };
  }, [open]);

  const list = ITEMS.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
  const run = (i: Item) => {
    setOpen(false);
    if (i.id) go(i.id); else if (i.href) window.open(i.href, "_blank", "noopener");
  };
  const step = (d: number) => setSel((s) => (s + d + list.length) % (list.length || 1));

  if (!open) return null;
  return (
    <div className="pal" onMouseDown={() => setOpen(false)}>
      <div className="pal-box" role="dialog" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()}>
        <input
          autoFocus
          placeholder="Type a command…"
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); step(1); }
            else if (e.key === "ArrowUp") { e.preventDefault(); step(-1); }
            else if (e.key === "Enter" && list[sel]) run(list[sel]);
          }}
        />
        <ul>
          {list.map((it, i) => (
            <li key={it.label}>
              <button type="button" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => run(it)}>
                {it.label}<span>{it.id ? "↵ section" : "↗"}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function BlackHole() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => startBlackHole(cv.current!, reduced()), []);
  return (
    <div className="bh" aria-hidden="true">
      <span className="bh-halo" />
      <canvas ref={cv} />
    </div>
  );
}

const FOOT_NAV: [string, string][] = [["home", "Home"], ["about", "About me"], ["work", "Work"], ["skills", "Skills"], ["blog", "Blog"], ["music", "Music"], ["contact", "Contact"]];
const FOOT_SOCIAL = [4, 0, 2, 3, 1].map((i) => LINKS[i]); // github, telegram, tiktok, facebook, discord

export function Footer() {
  return (
    <footer className="footer">
      <div className="foot-grid">
        <div className="foot-brand">
          <button type="button" className="foot-logo" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
            <i className="fa-solid fa-terminal" aria-hidden="true" />YeimBora.dev
          </button>
          <p>Building modern web experiences with clean code, sharp typography and a security-first mindset.</p>
        </div>
        <nav className="foot-col" aria-label="Footer">
          <h4>Navigation</h4>
          {FOOT_NAV.map(([id, label]) => <button type="button" key={id} onClick={() => go(id)}>{label}</button>)}
        </nav>
        <div className="foot-col">
          <h4>Connect</h4>
          <div className="foot-social">
            {FOOT_SOCIAL.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.name}><i className={l.icon} /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} Bora Yeim. All rights reserved.</span>
        <span className="status"><i aria-hidden="true" />status: online</span>
        <button type="button" className="foot-top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>Back to top <i className="fa-solid fa-arrow-up" /></button>
      </div>
    </footer>
  );
}
