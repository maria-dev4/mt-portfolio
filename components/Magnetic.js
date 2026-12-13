"use client";

import { useRef } from "react";

export default function Magnetic({ children, className = "", ...props }) {
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const leave = () => {
    ref.current.style.transform = "";
  };

  return (
    <a ref={ref} className={`${className} magnetic`} onMouseMove={move} onMouseLeave={leave} {...props}>
      {children}
    </a>
  );
}
