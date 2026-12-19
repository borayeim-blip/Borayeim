import { useEffect, useRef, useState } from "react";
import { abilities, blog, skills, work } from "../data";
import { decode, fx, reveal } from "../hooks";

/** Section heading that fades in and decodes from random glyphs when it enters the viewport. */
export function Title({ text, sub }: { text: string; sub?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let stop = () => {};
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add("in");
      stop = decode(el, text);
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); stop(); };
  }, [text]);
  return <h2 ref={ref} className={sub ? "hero-title rv sub" : "hero-title rv"}>{text}</h2>;
}

export function About() {
  return (
    <section id="about">
      <Title text="About me" />
      <p className="hero-lead" ref={reveal()}>
        Hi, I’m Bora, a full-stack web developer, cybersecurity researcher, and designer.
        I design intuitive interfaces, build the APIs behind them, and use ethical hacking to find and fix security flaws.
      </p>
      <Title text="What I'm doing" sub />
      <div className="ability">
        {abilities.map((a, i) => (
          <div className="ability-block" key={a.title} ref={fx(i)}>
            <h3 className="title">{a.title}</h3>
            <p>{a.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const TABS: [string, string][] = [["Tools", "fa-screwdriver-wrench"], ["Dev Tools", "fa-code"], ["Games", "fa-gamepad"], ["FiveM", "fa-server"]];

export function Work() {
  const [tab, setTab] = useState(0);
  const g = work[tab];
  return (
    <section id="work">
      <Title text="Work" />
      <div className="tabs" role="tablist">
        {work.map((w, i) => (
          <button type="button" role="tab" key={w.title} aria-selected={i === tab} onClick={() => setTab(i)}>
            <i className={`fa-solid ${TABS[i]?.[1] ?? "fa-folder"}`} />
            {TABS[i]?.[0] ?? w.title}
          </button>
        ))}
      </div>
      <div className="work-container" key={g.title}>
        <div className={g.reverse ? "head reverse" : "head"} ref={reveal()}>
          <img src={g.icon} alt={g.title} loading="lazy" />
          <div>
            <h3 className="hero-subtitle">{g.title}</h3>
            <p className="hero-lead">{g.desc}</p>
          </div>
        </div>
        <div className="body">
          {g.items.map((p, i) => (
            <a
              key={p.name}
              className={p.server ? "server" : undefined}
              href={p.href}
              target={p.href ? "_blank" : undefined}
              rel="noopener noreferrer"
              ref={fx(i)}
            >
              <img src={p.img} alt={p.name} loading="lazy" />
              <div>
                <h4>{p.name}{p.aka && <> <span className="aka">({p.aka})</span></>}</h4>
                <p className="hero-lead">{p.desc}</p>
                {p.role && (
                  <ul className="tags">
                    <li className="role">{p.role}</li>
                    {p.tags?.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </div>
              {p.server && <span className="join">Join the Discord <i className="fa-brands fa-discord" /></span>}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <Title text="Skills" />
      <p className="hero-lead" ref={reveal()}>
        While I may not have every language syntax memorized, my strong grasp of core programming
        concepts allows me to effectively build and innovate across various languages and technologies.
      </p>
      {skills.map((g) => (
        <div key={g.title}>
          <h4 className="hero-subtitle" ref={reveal()}>{g.title}</h4>
          <div className="lang-btns">
            {g.items.map((s, i) => (
              <button type="button" key={s.name} ref={reveal(i)}>
                <div className="icon-box">
                  <img src={s.icon} alt={s.name} loading="lazy" style={s.invert ? { filter: "invert(1)" } : undefined} />
                </div>
                <p>{s.name}</p>
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function Blog() {
  return (
    <section id="blog">
      <Title text="Blog" />
      <div className="blogs">
        {blog.map((b, i) => (
          <a className="blog-box" key={b.img} href={b.href} target={b.href ? "_blank" : undefined} rel="noopener noreferrer" ref={fx(i)}>
            <img src={b.img} alt={b.alt} loading="lazy" />
            <p className="hero-lead">{b.text}</p>
          </a>
        ))}
      </div>
      <div className="more-blog" ref={reveal()}>
        <h2>Want to read more?</h2>
        <a href="https://github.com/Borayeim" target="_blank" rel="noopener noreferrer">Visit github.com/Borayeim</a>
      </div>
    </section>
  );
}
