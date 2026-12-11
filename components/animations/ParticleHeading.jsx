"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { whenIdle } from "@/lib/whenIdle";

/*
  A heading that is built from particles.

  The real text stays in the HTML (for Google and screen readers). A canvas
  on top draws the same words as small dots that start a little out of place
  and settle into the letters. From 50% of the build the real text fades in
  and the canvas fades out; at 85% the real text is fully there.

  play="load":   builds once when the page loads (hero title).
  play="scroll": builds while the heading scrolls in: it starts when the
                 heading enters the screen and is done at 60% of the screen
                 height (well before the middle on a laptop). It never goes
                 back, so scrolling up does not break the text again.

  Usage:
    <ParticleHeading level={1} play="load">Page title</ParticleHeading>
    <ParticleHeading level={2}>Section title</ParticleHeading>
*/

// Distance (px) the canvas reaches outside the heading, so out-of-place dots stay visible.
const CANVAS_PADDING = 48;
// How far (px) a dot starts from its place in the letters.
const SCATTER_X = 36;
const SCATTER_Y = 24;
// Particles are drawn in a few color steps instead of one color per dot (much faster).
const COLOR_STEPS = 8;
const MAX_PARTICLES = 2600;

export default function ParticleHeading({ level = 2, play = "scroll", className, children }) {
  const Tag = `h${level}`;
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const canvasRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, (context) => {
        const heading = headingRef.current;
        const text = textRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const state = { progress: 0 };
        let particles = [];
        let groups = [];
        let size = { width: 0, height: 0 };

        function render() {
          const p = state.progress;
          const textOpacity = gsap.utils.clamp(0, 1, (p - 0.5) / 0.35);
          // The dots fade in at the start, so no dot cloud shows before the build.
          const dotsOpacity = gsap.utils.clamp(0, 1, p / 0.15) * (1 - textOpacity);
          text.style.opacity = textOpacity;
          canvas.style.opacity = dotsOpacity;
          ctx.clearRect(0, 0, size.width, size.height);
          if (!dotsOpacity) return;

          // Sort every dot into a color step, then draw each step in one go.
          for (const group of groups) {
            group.buckets.forEach((bucket) => (bucket.length = 0));
            for (const dot of group.particles) {
              const t = gsap.utils.clamp(0, 1, (p - dot.delay) / 0.5);
              const eased = 1 - Math.pow(1 - t, 3);
              const step = Math.min(COLOR_STEPS - 1, Math.floor(eased * COLOR_STEPS));
              group.buckets[step].push(dot, eased);
            }
            group.buckets.forEach((bucket, step) => {
              ctx.fillStyle = group.colors[step];
              for (let i = 0; i < bucket.length; i += 2) {
                const dot = bucket[i];
                const e = bucket[i + 1];
                const x = dot.sx + (dot.tx - dot.sx) * e;
                const y = dot.sy + (dot.ty - dot.sy) * e;
                ctx.fillRect(x, y, dot.size, dot.size);
              }
            });
          }
        }

        function build() {
          const box = heading.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          size = { width: box.width + CANVAS_PADDING * 2, height: box.height + CANVAS_PADDING * 2 };

          canvas.width = size.width * dpr;
          canvas.height = size.height * dpr;
          canvas.style.width = `${size.width}px`;
          canvas.style.height = `${size.height}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // 1. Draw every word, with its own font and color, on a hidden canvas.
          const sample = document.createElement("canvas");
          sample.width = Math.ceil(size.width);
          sample.height = Math.ceil(size.height);
          const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
          drawWords(sampleCtx, text, box);

          // 2. Read the pixels back: every filled pixel on a grid becomes a dot.
          const pixels = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;
          const gap = pickGap(pixels, sample.width, sample.height, window.innerWidth < 768 ? 3 : 2);
          const byColor = new Map();

          for (let y = 0; y < sample.height; y += gap) {
            for (let x = 0; x < sample.width; x += gap) {
              const i = (y * sample.width + x) * 4;
              if (pixels[i + 3] < 140) continue;

              const key = `${pixels[i]},${pixels[i + 1]},${pixels[i + 2]}`;
              if (!byColor.has(key)) byColor.set(key, []);
              byColor.get(key).push({
                tx: x,
                ty: y,
                sx: x + gsap.utils.random(-SCATTER_X, SCATTER_X),
                sy: y + gsap.utils.random(-SCATTER_Y, SCATTER_Y),
                // Dots on the left arrive first: the text builds from left to right.
                delay: (x / size.width) * 0.3 + Math.random() * 0.08,
                size: gap * 0.8,
              });
            }
          }

          const accent = readColor(getComputedStyle(heading).getPropertyValue("--color-accent"));
          groups = [...byColor].map(([key, list]) => ({
            particles: list,
            colors: makeColorSteps(accent, key.split(",").map(Number)),
            buckets: Array.from({ length: COLOR_STEPS }, () => []),
          }));
          particles = groups.flatMap((group) => group.particles);
          render();
        }

        // Making the dots reads the page and is slow, so a scroll heading makes
        // them when the browser is idle (lib/whenIdle.js), or when it scrolls in
        // before that. Only the hero title makes them right away.
        function buildOnce() {
          if (particles.length || !heading.isConnected) return;
          build();
        }
        let cancelIdleBuild = () => {};

        // Fonts change the size of the words, so wait for them first.
        // Named, so GSAP cleans up the animations made after the fonts load.
        const start = context.add("start", () => {
          if (!heading.isConnected) return;

          if (play === "load") {
            build();
            gsap.to(state, { progress: 1, duration: 0.8, ease: "power2.out", onUpdate: render });
            return;
          }

          cancelIdleBuild = whenIdle(buildOnce);

          // The scroll position drives the build, but it only moves forward.
          const scroll = { progress: 0 };
          gsap.to(scroll, {
            progress: 1,
            ease: "none",
            scrollTrigger: { trigger: heading, start: "top bottom", end: "top 60%", scrub: true },
            onUpdate: () => {
              if (scroll.progress <= state.progress) return;
              buildOnce();
              state.progress = scroll.progress;
              render();
            },
          });
        });

        document.fonts.ready.then(start);

        // Rebuild the dots when the heading changes width (screen rotate, resize).
        let lastWidth = heading.offsetWidth;
        let timer;
        const observer = new ResizeObserver(() => {
          if (heading.offsetWidth === lastWidth || !particles.length) return;
          lastWidth = heading.offsetWidth;
          clearTimeout(timer);
          timer = setTimeout(build, 200);
        });
        observer.observe(heading);

        return () => {
          cancelIdleBuild();
          observer.disconnect();
          clearTimeout(timer);
          text.style.opacity = "";
          canvas.style.opacity = "";
        };
      });
    },
    { scope: headingRef },
  );

  return (
    <Tag ref={headingRef} className={cn(`heading-${level}`, "particle-heading", className)}>
      <span ref={textRef} className="particle-heading-text">
        {children}
      </span>
      <canvas ref={canvasRef} className="particle-heading-canvas" aria-hidden="true" />
    </Tag>
  );
}

// Draws each word of `element` at the same place it has on the page.
function drawWords(ctx, element, box) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  ctx.textBaseline = "alphabetic";

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const style = getComputedStyle(node.parentElement);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.letterSpacing = style.letterSpacing;
    ctx.fillStyle = style.color;

    for (const match of node.textContent.matchAll(/\S+/g)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getBoundingClientRect();
      const metrics = ctx.measureText(match[0]);
      const fontHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
      const x = rect.left - box.left + CANVAS_PADDING;
      const y = rect.top - box.top + CANVAS_PADDING + (rect.height - fontHeight) / 2 + metrics.fontBoundingBoxAscent;
      ctx.fillText(match[0], x, y);
    }
  }
}

// Picks the smallest grid gap that keeps the number of dots under MAX_PARTICLES.
function pickGap(pixels, width, height, gap) {
  let filled = 0;
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] >= 140) filled++;
  while (filled / (gap * gap) > MAX_PARTICLES) gap++;
  return gap;
}

// Turns any CSS color (oklch, hex, color-mix...) into [r, g, b].
function readColor(color) {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  ctx.fillStyle = color.trim() || "currentColor";
  ctx.fillRect(0, 0, 1, 1);
  return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
}

// Colors from lime (out of place) to the text color (in place), a bit see-through at the start.
function makeColorSteps(from, to) {
  return Array.from({ length: COLOR_STEPS }, (_, step) => {
    const t = step / (COLOR_STEPS - 1);
    const [r, g, b] = from.map((value, i) => Math.round(value + (to[i] - value) * t));
    return `rgba(${r}, ${g}, ${b}, ${0.5 + t * 0.5})`;
  });
}
