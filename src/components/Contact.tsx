import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { LINKS } from "../links";
import { LINE1, LINE2 } from "../voltage";
import { fx, reveal } from "../hooks";
import { Title } from "./Sections";

const env = import.meta.env;
const SERVICE: string = env.VITE_EMAILJS_SERVICE ?? "service_ep5msmt";
const TEMPLATE: string = env.VITE_EMAILJS_TEMPLATE ?? "template_77la8s8";
const KEY: string = env.VITE_EMAILJS_KEY ?? "crpH3Ekvbjl1jLyAD";

type Status = "idle" | "sending" | "ok" | "err";

function VoltageButton({ busy }: { busy: boolean }) {
  return (
    <div className="voltage-button">
      <button type="submit" disabled={busy}>{busy ? "Sending…" : "Send Message"}</button>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 234.6 61.3" preserveAspectRatio="none" aria-hidden="true">
        <filter id="glow">
          <feGaussianBlur className="blur" result="coloredBlur" stdDeviation="2" />
          <feTurbulence type="fractalNoise" baseFrequency="0.075" numOctaves={1} result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="30" xChannelSelector="R" yChannelSelector="G" result="displace" />
          <feMerge>
            {["coloredBlur", "coloredBlur", "coloredBlur", "displace", "SourceGraphic"].map((r, i) => <feMergeNode key={i} in={r} />)}
          </feMerge>
        </filter>
        <path className="voltage line-1" d={LINE1} fill="transparent" stroke="#fff" />
        <path className="voltage line-2" d={LINE2} fill="transparent" stroke="#fff" />
      </svg>
      <div className="dots">{[1, 2, 3, 4, 5].map((n) => <div key={n} className={`dot dot-${n}`} />)}</div>
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, d = new FormData(form);
    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE,
        TEMPLATE,
        { from_name: d.get("name"), from_email: d.get("email"), from_phone: d.get("phone"), message: d.get("message") },
        { publicKey: KEY },
      );
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("err");
    }
  };

  return (
    <section id="contact">
      <Title text="Contact me" />
      <div className="contact-grid">
        <div>
          <h3 className="hero-subtitle" ref={reveal()}>Send a message</h3>
          <div className="contact-form" ref={reveal(1)}>
            <form onSubmit={onSubmit}>
          <div className="form-group"><label htmlFor="name">Name:</label><input type="text" id="name" name="name" required /></div>
          <div className="form-group"><label htmlFor="email">Email:</label><input type="email" id="email" name="email" required /></div>
          <div className="form-group"><label htmlFor="phone">Phone:</label><input type="tel" id="phone" name="phone" required /></div>
          <div className="form-group"><label htmlFor="message">Message:</label><textarea id="message" name="message" rows={5} required /></div>
          <VoltageButton busy={status === "sending"} />
        </form>
            <p id="responseMessage" className={status === "ok" || status === "err" ? "show" : undefined} aria-live="polite">
          {status === "ok" ? "Message sent successfully!" : status === "err" ? "Failed to send message. Please try again." : ""}
        </p>
          </div>
        </div>
        <div>
          <h3 className="hero-subtitle" ref={reveal()}>Find me</h3>
          <div className="social-btns">
            {LINKS.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" ref={fx(i)}>
                <i className={l.icon} />
                <span className="label"><b>{l.name}</b><span>{l.handle}</span></span>
                <span className="go" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
