"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MagnifyingGlass } from "@phosphor-icons/react";
import { PROJECTS } from "@/lib/projects";
import { PROFILE_LINKS } from "@/lib/featured";
import CommandPalette from "./CommandPalette";
import s from "./Navbar.module.css";

export default function Navbar({ isHome = false }: { isHome?: boolean }) {
  const prefix = isHome ? "" : "/";
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className={s.stickyWrap}>
        <nav className={s.island} aria-label="Primary">
          <Link href="/" className={s.brand}>
            <span className={s.mark} aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#111318" />
                <path
                  d="M9.5 8.5V23.5H17.5"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="square"
                />
                <circle cx="22" cy="22" r="2.25" fill="#60a5fa" />
              </svg>
            </span>
            <span className={s.brandName}>Liraz Amir</span>
          </Link>

          <div className={s.links}>
            <Link href={`${prefix}#work`} className={s.link}>
              Selected work
            </Link>
            <Link href={`${prefix}#capabilities`} className={s.link}>
              Experience
            </Link>
            <Link href={`${prefix}#projects`} className={s.link}>
              Archive
              <span className={`${s.count} tabular`} aria-hidden="true">
                {PROJECTS.length}
              </span>
            </Link>
          </div>

          <div className={s.actions}>
            <button
              type="button"
              className={s.cmdBtn}
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick search (Command K)"
            >
              <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
              <span className={s.cmdText}>Search</span>
              <kbd className={s.kbd} aria-hidden="true">
                ⌘K
              </kbd>
            </button>

            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={s.secondaryExt}
            >
              GitHub
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={s.primaryExt}
            >
              LinkedIn
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
