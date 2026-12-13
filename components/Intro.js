"use client";

import { useEffect, useState } from "react";

export default function Intro() {
  const [phase, setPhase] = useState("show");

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("intro-seen")) {
      root.setAttribute("data-ready", "1");
      setPhase("gone");
      return;
    }
    const leave = setTimeout(() => {
      root.setAttribute("data-ready", "1");
      setPhase("leave");
    }, 1000);
    const done = setTimeout(() => {
      sessionStorage.setItem("intro-seen", "1");
      setPhase("gone");
    }, 1500);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={phase === "leave" ? "intro leave" : "intro"} aria-hidden="true">
      <span>M</span>
    </div>
  );
}
