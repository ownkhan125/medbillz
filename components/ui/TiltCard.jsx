"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/cn";

/*
  A glass card that tilts toward the mouse (max 6deg).
  The glass sits on its own layer behind the content, so the lifted heading
  keeps its depth.
  as: "div" (default), "article" or "link" (a Next.js <Link>, give it href).
  Mark the heading with `data-tilt-lift` to lift it on hover.
  No tilt on touch or pen, or when the visitor turned motion off.
  At rest the card has no transform at all and only the hovered card is 3D:
  a 3D layer on every card made scrolling lag.
  Styles are in styles/glass.css.

  Usage:
    <TiltCard as="article" className="analytics-tile">
      <h3 data-tilt-lift>Billing Analytics</h3>
    </TiltCard>
*/
const MAX_TILT = 6;
const SPRING = { stiffness: 220, damping: 22 };

const tags = {
  div: motion.div,
  article: motion.article,
  link: motion.create(Link),
};

export default function TiltCard({
  as = "div",
  className,
  children,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const transform = useTransform([rotateX, rotateY], ([x, y]) =>
    x === 0 && y === 0
      ? "none"
      : `perspective(900px) rotateX(${x}deg) rotateY(${y}deg)`,
  );
  const Tag = tags[as];

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;

    rotateY.set(x * 2 * MAX_TILT);
    rotateX.set(-y * 2 * MAX_TILT);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Tag
      className={cn("tilt-card", className)}
      style={{ transform }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      <span className="tilt-card-glass glass" aria-hidden="true" />
      {children}
    </Tag>
  );
}
