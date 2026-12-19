import { useEffect, useRef } from "react";
import { LINKS } from "../links";
import { decode, reduced, reveal, type Vars } from "../hooks";

const ROLES = ["FiveM Developer", "WEB DEVELOPER", "Security Researcher", "DESIGNER", "ETHICAL HACKING", "CONTENT CREATION"];
const SOCIAL = [4, 0, 3, 2].map((i) => LINKS[i]); // github, telegram, facebook, tiktok

const CHIPS: { cls: string; icon: string; label: string }[] = [
  { cls: "c1", icon: "fa-brands fa-react", label: "React" },
  { cls: "c2", icon: "fa-brands fa-git-alt", label: "git push" },
  { cls: "c3", icon: "fa-brands fa-node-js", label: "Node.js" },
  { cls: "c4", icon: "fa-solid fa-shield-halved", label: "pentest" },
  { cls: "c5", icon: "fa-solid fa-terminal", label: "npm run dev" },
];

/** Developer backdrop: dot grid + aurora orbs + a floating editor window + stack chips (pure CSS, no canvas). */
function DevBackdrop() {
  return (
    <>
      <span className="fx-grid" />
      <span className="fx-orb fx-orb-a" />
      <span className="fx-orb fx-orb-b" />
      <div className="fx-code">
        <div className="fx-bar"><i /><i /><i /><b>bora.ts</b></div>
        <div className="fx-body">
          <p style={{ "--i": 0 } as Vars}><em>const</em> <u>bora</u> = {"{"}</p>
          <p style={{ "--i": 1 } as Vars}>&nbsp;&nbsp;role: <s>"Full-stack Dev"</s>,</p>
          <p style={{ "--i": 2 } as Vars}>&nbsp;&nbsp;stack: [<s>"React"</s>, <s>"Node"</s>, <s>"Lua"</s>],</p>
          <p style={{ "--i": 3 } as Vars}>&nbsp;&nbsp;focus: <s>"Security"</s>,</p>
          <p style={{ "--i": 4 } as Vars}>&nbsp;&nbsp;coffee: <b>Infinity</b>,</p>
          <p style={{ "--i": 5 } as Vars}>{"}"};</p>
          <p style={{ "--i": 6 } as Vars}><u>bora</u>.<span className="fn">build</span>()<span className="caret" /></p>
        </div>
      </div>
      {CHIPS.map((c) => (
        <span key={c.cls} className={`fx-chip ${c.cls}`}><i className={c.icon} />{c.label}</span>
      ))}
    </>
  );
}

export function Hero() {
  const role = useRef<HTMLSpanElement>(null);
  const sec = useRef<HTMLElement>(null);

  // occasional glitch pulse (a class for ~1s every 6s, so the idle portrait costs nothing)
  useEffect(() => {
    if (reduced()) return;
    const el = sec.current!.querySelector(".hacker-portrait")!;
    let t = 0;
    const id = setInterval(() => {
      el.classList.add("glitching");
      t = window.setTimeout(() => el.classList.remove("glitching"), 950);
    }, 6000);
    return () => { clearInterval(id); clearTimeout(t); };
  }, []);

  // lerp-smoothed pointer parallax -> --mx / --my (-0.5..0.5) read by the CSS depth layers
  useEffect(() => {
    const el = sec.current!;
    if (reduced() || !matchMedia("(hover: hover)").matches) return;
    let tx = 0, ty = 0, px = 0, py = 0, raf = 0;
    const frame = () => {
      px += (tx - px) * 0.07; py += (ty - py) * 0.07;
      el.style.setProperty("--mx", px.toFixed(4));
      el.style.setProperty("--my", py.toFixed(4));
      raf = Math.abs(tx - px) + Math.abs(ty - py) > 0.0005 ? requestAnimationFrame(frame) : 0;
    };
    const move = (e: PointerEvent) => {
      if (scrollY > innerHeight) return;
      tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
      raf ||= requestAnimationFrame(frame);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); };
  }, []);

  useEffect(() => {
    let i = 0, stop = () => {};
    const id = setInterval(() => {
      stop();
      i = (i + 1) % ROLES.length;
      stop = decode(role.current!, ROLES[i], 900);
    }, 3600);
    return () => { clearInterval(id); stop(); };
  }, []);

  return (
    <section id="home" ref={sec}>
      <div className="container snow">
        <div className="portrait-fx" aria-hidden="true">
          <DevBackdrop />
        </div>
        <div className="hacker-portrait" ref={reveal(1)}>
          <img src="/img/bora.png" alt="Portrait of Bora Yeim" id="img" className="responsive-img" />
          <span className="scan" aria-hidden="true" />
          <div className="hud-layer" aria-hidden="true">
            <span className="hud hud-tl">&gt; <span className="hud-cmd">root@bora:~# </span>access_granted</span>
            <span className="hud hud-br">[ SYSTEM BREACHED ]</span>
          </div>
        </div>
      </div>

      <div className="left">
        <h1 className="hero-subtitle" ref={reveal(0)}>
          <span className="grad">I am</span>
          <span className="wave" aria-label="YeimBora">
            {[..."YeimBora"].map((c, i) => <i key={i} aria-hidden="true" style={{ "--i": i } as Vars}>{c}</i>)}
          </span>
        </h1>
        <h2 className="hero-title" ref={reveal(1)}>
          DEVELOPER +
          <span id="ani-txt" ref={role}>{ROLES[0]}</span>
        </h2>
        <p className="hero-lead" ref={reveal(2)}>
          I build fast, responsive web applications and use my cybersecurity research to protect user data.
        </p>
        <div className="cta" ref={reveal(3)}>
          <a className="open-file" href="/Yeim-Bora-CV.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Yeim Bora’s CV (PDF, opens in a new tab)">
            <span className="file-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 71 67">
                <path strokeWidth="5" stroke="black" d="M41.7322 11.7678L42.4645 12.5H43.5H68.5V64.5H2.5V2.5H32.4645L41.7322 11.7678Z" />
              </svg>
              <span className="file-front" />
            </span>
            CV
          </a>
          <button type="button" className="btn-ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Contact me <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
        <div className="social-btns" ref={reveal(4)}>
          <span className="find">FIND ME</span>
          {SOCIAL.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.handle}>
              <i className={l.icon} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
