"use client";

import { useRef } from "react";
import s from "./SpotlightCard.module.css";

export default function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      className={`${s.shell} ${className}`}
      onPointerMove={onMove}
    >
      <div className={s.glow} aria-hidden="true" />
      <div className={`${s.core} ${innerClassName}`}>{children}</div>
    </div>
  );
}
