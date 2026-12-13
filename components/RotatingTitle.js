"use client";

import { useEffect, useState } from "react";

const roles = ["Junior Full Stack Developer.", "Next.js Developer.", "React Developer.", "Node.js Developer."];

export default function RotatingTitle() {
  const [state, setState] = useState({ index: 0, swapped: false });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setState((prev) => ({ index: (prev.index + 1) % roles.length, swapped: true }));
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <span
      key={state.index}
      className={state.swapped ? "role swap" : "role rise"}
      style={state.swapped ? undefined : { "--d": "0.45s" }}
    >
      {roles[state.index]}
    </span>
  );
}
