// Paint a vertical light profile once, then stretch it into individual rays.
function lightRay(violet: boolean) {
  const ray = document.createElement("canvas");
  ray.width = 1;
  ray.height = 256;
  const g = ray.getContext("2d")!;
  const light = g.createLinearGradient(0, 0, 0, ray.height);
  light.addColorStop(0, "transparent");
  light.addColorStop(.5, violet ? "#5423ec45" : "#2348ec55");
  light.addColorStop(.72, violet ? "#8a3affad" : "#2776ffb0");
  light.addColorStop(.8, violet ? "#b27cff" : "#52d8ff");
  light.addColorStop(.85, violet ? "#5725fd55" : "#1247fe55");
  light.addColorStop(1, "transparent");
  g.fillStyle = light;
  g.fillRect(0, 0, 1, ray.height);
  return ray;
}

export function startAurora(canvas: HTMLCanvasElement, sky: HTMLCanvasElement, still: boolean) {
  const g = canvas.getContext("2d");
  const stars = sky.getContext("2d");
  if (!g || !stars) return () => {};
  const blue = lightRay(false), purple = lightRay(true);
  const { sin, cos } = Math;
  let frame = 0, last = 0, time = 0;

  // A small, soft light layer keeps the cost independent of the screen's pixel density.
  const draw = () => {
    const w = canvas.width, h = canvas.height;
    g.clearRect(0, 0, w, h);
    g.globalCompositeOperation = "lighter";
    const t = time * .32;
    for (let layer = 0; layer < 2; layer++) {
      const phase = t * (layer ? -.74 : 1) + layer * 3;
      const ray = layer ? purple : blue;
      // Shear the rays together, then vary their spacing to create brighter folds.
      g.save();
      g.transform(1, 0, -.16, 1, 0, 0);
      for (let i = -100; i < w + 150; i++) {
        const u = i / w;
        const fold = sin(u * 10 + phase) + .45 * sin(u * 19 - phase * 1.3);
        const x = i + w * .038 * fold;
        const edge = .16 + .095 * cos(6 * u + phase) + .038 * fold + layer * .075;
        const size = h * (.58 + .13 * sin(u * 12 - phase) + .06 * cos(u * 43 + t));
        const shimmer = .8 + .14 * sin(u * 97 - phase * 2) + .06 * cos(u * 187 + t);
        g.globalAlpha = (.21 + .09 * sin(u * 8 + phase)) * shimmer;
        g.drawImage(ray, x, edge * h - size * .8, 1.5, size);
      }
      g.restore();
    }
  };

  const resize = () => {
    const w = innerWidth, h = innerHeight;
    canvas.width = Math.min(640, w);
    canvas.height = Math.min(400, h);
    const scale = Math.min(devicePixelRatio || 1, 2);
    sky.width = Math.round(w * scale);
    sky.height = Math.round(h * scale);
    stars.setTransform(scale, 0, 0, scale, 0, 0);
    stars.fillStyle = "#c8dcff";
    for (let i = 0; i < Math.min(360, w * h / 5600); i++) {
      stars.globalAlpha = .16 + Math.random() * .52;
      stars.beginPath();
      stars.arc(Math.random() * w, Math.random() * h, .35 + Math.random() * .8, 0, 2 * Math.PI);
      stars.fill();
    }
    draw();
  };
  const animate = (now: number) => {
    frame = requestAnimationFrame(animate);
    if (now - last < 1000 / 30 - 1) return;
    time += Math.min(80, now - last) / 1000;
    last = now;
    draw();
  };
  resize();
  if (!still) frame = requestAnimationFrame(animate);
  addEventListener("resize", resize);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("resize", resize);
  };
}
