"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.scss";

const MOBILE_QUERY = "(max-width: 767px)";

// Mobile hero background: points appear, glide freely, reach out to nearby
// points with a line that draws itself, then fade away and are replaced.
// Nothing is drawn over the text: the empty parts of the hero hold the mesh.
const TARGET_NODES = 26; // for a 375x680 hero; scales with free area
const LINK = 95; // px: points closer than this connect
const LINE_GROW_MS = 900; // time for a new line to draw from one point to the other
const SPEED_MIN = 9; // px per second
const SPEED_MAX = 18;
const TEXT_PAD = 10; // px kept clear around every text line and button

type Node = {
  id: number;
  x: number;
  y: number;
  heading: number;
  turn: number; // slow change of heading, radians per second
  speed: number;
  r: number;
  born: number;
  life: number; // ms
};

type Rect = { x: number; y: number; w: number; h: number };

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.matchMedia(MOBILE_QUERY).matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const hero = canvas.parentElement;
    if (!hero) return;

    let w = 0;
    let h = 0;
    let blocked: Rect[] = [];
    let target = TARGET_NODES;
    let nodes: Node[] = [];
    let nextId = 0;
    // Line progress per pair "a-b": 0 → 1 while growing, kept while linked.
    const links = new Map<string, number>();
    let raf = 0;
    let running = false;
    let inView = true;
    let last = performance.now();

    const inBlocked = (x: number, y: number) =>
      blocked.some(
        (r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h
      );

    // Every visible line of text and every button, as boxes on the canvas.
    const measureText = () => {
      const base = canvas.getBoundingClientRect();
      const rects: Rect[] = [];
      const add = (r: DOMRect) => {
        if (r.width < 1 || r.height < 1) return;
        rects.push({
          x: r.left - base.left - TEXT_PAD,
          y: r.top - base.top - TEXT_PAD,
          w: r.width + TEXT_PAD * 2,
          h: r.height + TEXT_PAD * 2,
        });
      };
      hero
        .querySelectorAll<HTMLElement>("h1, p, a, button")
        .forEach((el) => {
          if (el.matches("a, button") || el.closest("h1")) {
            add(el.getBoundingClientRect());
            return;
          }
          // Paragraphs: one box per line, so the space beside short lines
          // stays free for the mesh.
          const range = document.createRange();
          range.selectNodeContents(el);
          Array.from(range.getClientRects()).forEach(add);
        });
      blocked = rects;
    };

    const freePoint = (): [number, number] | null => {
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        if (!inBlocked(x, y)) return [x, y];
      }
      return null;
    };

    const spawn = (now: number, age = 0) => {
      const p = freePoint();
      if (!p) return;
      nodes.push({
        id: nextId++,
        x: p[0],
        y: p[1],
        heading: Math.random() * Math.PI * 2,
        turn: (Math.random() - 0.5) * 0.5,
        speed: SPEED_MIN + Math.random() * (SPEED_MAX - SPEED_MIN),
        r: 1.6 + Math.random() * 1.2,
        born: now - age,
        life: 9000 + Math.random() * 9000,
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureText();

      const textArea = blocked.reduce((s, r) => s + r.w * r.h, 0);
      const free = Math.max(0, w * h - textArea);
      target = Math.max(
        10,
        Math.round((TARGET_NODES * free) / (375 * 680 * 0.55))
      );

      // Start with a mesh already in place, at mixed ages.
      const now = performance.now();
      nodes = [];
      links.clear();
      for (let i = 0; i < target; i++) spawn(now, Math.random() * 8000);
    };

    // 0 → 1 → 0 over a node's life, with soft fades at both ends.
    const presence = (n: Node, now: number) => {
      const age = now - n.born;
      const fadeIn = Math.min(1, age / 1400);
      const fadeOut = Math.min(1, (n.life - age) / 1800);
      return Math.max(0, Math.min(fadeIn, fadeOut));
    };

    const update = (now: number, dt: number) => {
      const s = dt / 1000;
      for (const n of nodes) {
        n.turn += (Math.random() - 0.5) * 0.6 * s;
        n.turn = Math.max(-0.35, Math.min(0.35, n.turn));
        n.heading += n.turn * s;
        const nx = n.x + Math.cos(n.heading) * n.speed * s;
        const ny = n.y + Math.sin(n.heading) * n.speed * s;
        // Glide away from text and the edges instead of crossing them.
        if (inBlocked(nx, ny) || nx < 4 || nx > w - 4 || ny < 4 || ny > h - 4) {
          n.heading += Math.PI * (0.6 + Math.random() * 0.4);
          continue;
        }
        n.x = nx;
        n.y = ny;
      }
      nodes = nodes.filter((n) => now - n.born < n.life);
      while (nodes.length < target) spawn(now);
    };

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const alive = new Set<string>();

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const pa = presence(a, now);
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          // Skip links that are too long or would cut across text.
          if (d >= LINK || inBlocked((a.x + b.x) / 2, (a.y + b.y) / 2)) continue;
          const key = a.id < b.id ? `${a.id}-${b.id}` : `${b.id}-${a.id}`;
          alive.add(key);
          const prog = Math.min(1, (links.get(key) ?? 0) + dt / LINE_GROW_MS);
          links.set(key, prog);

          // The older point reaches out to the newer one.
          const [from, to] = a.born <= b.born ? [a, b] : [b, a];
          const ease = 1 - Math.pow(1 - prog, 3);
          const ex = from.x + (to.x - from.x) * ease;
          const ey = from.y + (to.y - from.y) * ease;
          const alpha =
            (1 - d / LINK) * 0.32 * Math.min(pa, presence(b, now));
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        }
      }
      for (const key of links.keys()) if (!alive.has(key)) links.delete(key);

      for (const n of nodes) {
        const p = presence(n, now);
        const age = now - n.born;
        // A soft ring as a point is born.
        if (age < 1600) {
          const t = age / 1600;
          ctx.strokeStyle = `rgba(255,255,255,${0.22 * (1 - t)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + t * 9, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(210,210,210,${0.75 * p})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (0.4 + 0.6 * p), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      update(now, dt);
      draw(now, dt);
      raf = requestAnimationFrame(step);
    };

    // The motion is part of the brand, like the hero video, so it plays even
    // with "reduce motion" on (it is slow and has no flashing).
    const start = () => {
      if (running || !inView || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw(performance.now(), 0);
    start();
    // Text boxes move once the brand font has loaded.
    document.fonts?.ready.then(measureText);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    let lastWidth = window.innerWidth;
    const onResize = () => {
      // Ignore height-only changes from the mobile URL bar.
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      resize();
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className={styles.neural} aria-hidden="true" />
  );
}
