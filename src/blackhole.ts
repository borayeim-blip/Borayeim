/**
 * Black hole renderer (2D canvas, no libraries).
 * ~1000 particles orbit on a tilted disc with Keplerian speed (inner = faster).
 * Back half of the disc is drawn before the core (so the core hides it) and is also "lensed"
 * into an arch over the top; the front half is drawn after the core and bends under it.
 * Approaching side is brighter (doppler beaming). Returns a cleanup function.
 */
export function startBlackHole(canvas: HTMLCanvasElement, still: boolean): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const g = ctx;

  const N = innerWidth < 900 ? 700 : 1200;
  const K = 0.17;               // disc flattening (viewing angle)
  const TILT = -0.2;            // disc roll in radians
  const ca = Math.cos(TILT), sa = Math.sin(TILT);

  const STOPS: [number, number, number, number][] = [
    [0, 238, 245, 255], [0.3, 160, 195, 255], [0.62, 130, 120, 255], [1, 40, 205, 240],
  ];
  const colour = (t: number) => {
    for (let i = 1; i < STOPS.length; i++) {
      if (t <= STOPS[i][0]) {
        const a = STOPS[i - 1], b = STOPS[i], f = (t - a[0]) / (b[0] - a[0]);
        return `rgb(${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)},${Math.round(a[3] + (b[3] - a[3]) * f)})`;
      }
    }
    return "rgb(40,205,240)";
  };

  const ps = Array.from({ length: N }, () => {
    const t = Math.pow(Math.random(), 1.45);
    const r = 1.18 + t * 2.05;                        // in core radii
    return { t, r, th: Math.random() * Math.PI * 2, w: 1.5 / Math.pow(r, 1.5), a: 0.45 + Math.random() * 0.55, c: colour(t) };
  });

  let S = 0, R = 0, raf = 0, last = 0, core: CanvasGradient | null = null, glowG: CanvasGradient | null = null;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    S = canvas.clientWidth;
    if (!S) return;
    canvas.width = canvas.height = Math.round(S * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = S * 0.15;
    core = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, R * 1.04);
    core.addColorStop(0, "#000"); core.addColorStop(0.93, "#000"); core.addColorStop(1, "rgba(0,0,0,0)");
    // soft glow of the disc plane (drawn in flattened, tilted space so it matches the particles)
    glowG = g.createRadialGradient(0, 0, 0, 0, 0, R * 3.4);
    for (const [o, a] of [[0.3, 0], [0.37, 0.5], [0.5, 0.3], [0.68, 0.15], [0.85, 0.06], [1, 0]] as const) {
      glowG.addColorStop(o, o < 0.6 ? `rgba(205,222,255,${a})` : `rgba(130,125,255,${a})`);
    }
    if (still) draw(0);
  };

  // half: 0 = far half (y < 0), 1 = near half (y > 0)
  const glow = (half: 0 | 1) => {
    g.save();
    g.globalCompositeOperation = "lighter";
    g.translate(S / 2, S / 2);
    g.rotate(TILT);
    g.scale(1, K);
    g.beginPath();
    g.rect(-R * 3.4, half ? 0 : -R * 3.4, R * 6.8, R * 3.4);
    g.clip();
    g.fillStyle = glowG!;
    g.fillRect(-R * 3.4, -R * 3.4, R * 6.8, R * 6.8);
    g.restore();
  };

  const line = (x0: number, y0: number, x1: number, y1: number) => {
    const cx = S / 2, cy = S / 2;
    g.beginPath();
    g.moveTo(cx + x0 * ca - y0 * sa, cy + x0 * sa + y0 * ca);
    g.lineTo(cx + x1 * ca - y1 * sa, cy + x1 * sa + y1 * ca);
    g.stroke();
  };

  // pass 0 = far half (+ arch over the top), pass 1 = near half (+ thin arc under the core)
  const particles = (pass: 0 | 1) => {
    g.globalCompositeOperation = "lighter";
    g.lineCap = "round";
    for (const p of ps) {
      const s = Math.sin(p.th), front = s > 0;
      if (front !== (pass === 1)) continue;
      const dth = p.w * 0.3, th0 = p.th - dth;
      const dopp = 0.5 + 0.5 * Math.cos(p.th);        // right side approaches -> brighter
      const base = p.a * (0.16 + 0.6 * Math.pow(1 - p.t, 1.15)) * (0.45 + 0.75 * dopp);
      g.strokeStyle = p.c;
      g.lineWidth = 0.8 + (1 - p.t) * 1.5;
      // the disc itself
      g.globalAlpha = Math.min(base, 1);
      const r = p.r * R;
      line(r * Math.cos(th0), r * K * Math.sin(th0), r * Math.cos(p.th), r * K * s);
      // lensed image: far half bends over the top, near half under the bottom
      const rl = (pass === 0 ? 1.07 + p.t * 0.5 : 1.04 + p.t * 0.22) * R;
      const sy = pass === 0 ? -1 : 0.85;
      g.globalAlpha = Math.min(base * (pass === 0 ? 1.15 : 0.5), 1);
      g.lineWidth = pass === 0 ? 1.1 + (1 - p.t) * 1.2 : 0.9;
      line(rl * Math.cos(th0), sy * rl * Math.abs(Math.sin(th0)), rl * Math.cos(p.th), sy * rl * Math.abs(s));
    }
    g.globalAlpha = 1;
  };

  const draw = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!still) for (const p of ps) p.th += p.w * dt;
    g.clearRect(0, 0, S, S);
    glow(0);
    particles(0);
    // core: opaque black with a soft edge hides the far half of the disc
    g.globalCompositeOperation = "source-over";
    g.fillStyle = core!;
    g.beginPath(); g.arc(S / 2, S / 2, R * 1.04, 0, Math.PI * 2); g.fill();
    // photon ring: thin bright line plus two soft glows
    g.globalCompositeOperation = "lighter";
    const pulse = still ? 1 : 0.9 + 0.1 * Math.sin(now / 900);
    for (const [w, a] of [[16, 0.07], [6, 0.2], [1.8, 0.85]] as const) {
      g.lineWidth = w; g.strokeStyle = `rgba(215,232,255,${a * pulse})`;
      g.beginPath(); g.arc(S / 2, S / 2, R * 1.035, 0, Math.PI * 2); g.stroke();
    }
    glow(1);
    particles(1);
    g.globalCompositeOperation = "source-over";
  };

  const loop = (now: number) => { raf = requestAnimationFrame(loop); draw(now); };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  if (!still) { last = performance.now(); raf = requestAnimationFrame(loop); }
  return () => { cancelAnimationFrame(raf); ro.disconnect(); };
}
