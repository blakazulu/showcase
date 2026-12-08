"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";
import { PROJECTS } from "@/lib/projects";
import { PROFILE_LINKS } from "@/lib/featured";
import { primaryCat, COLORS, sortByDateDesc } from "@/lib/helpers";
import ProjectIcon from "./ProjectIcon";
import s from "./CommandPalette.module.css";

const ALL_SORTED = sortByDateDesc(PROJECTS);

interface QuickLink {
  id: string;
  label: string;
  sub: string;
  href: string;
  external?: boolean;
}

const QUICK_LINKS: QuickLink[] = [
  { id: "work", label: "Selected work", sub: "Jump to flagship showcase", href: "/#work" },
  { id: "capabilities", label: "Capabilities", sub: "Frontend, native, local AI, delivery", href: "/#capabilities" },
  { id: "projects", label: "All 21 projects", sub: "Searchable complete archive", href: "/#projects" },
  { id: "github", label: "GitHub", sub: "github.com/blakazulu", href: PROFILE_LINKS.github, external: true },
  { id: "linkedin", label: "LinkedIn", sub: "linkedin.com/in/liraz-amir", href: PROFILE_LINKS.linkedin, external: true },
];

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setCursor(0);
    inputRef.current?.focus();
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedProjects = ALL_SORTED.filter((p) => {
      if (!q) return true;
      const hay = `${p.name} ${p.tagline} ${p.short ?? ""} ${p.tech.join(" ")} ${p.cats.join(" ")}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, q ? 12 : 6);

    const matchedLinks = q
      ? QUICK_LINKS.filter((l) => `${l.label} ${l.sub}`.toLowerCase().includes(q))
      : QUICK_LINKS;

    return { projects: matchedProjects, links: matchedLinks };
  }, [query]);

  const totalItems = results.projects.length + results.links.length;

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => (totalItems > 0 ? (c + 1) % totalItems : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => (totalItems > 0 ? (c - 1 + totalItems) % totalItems : 0));
      } else if (e.key === "Enter" && totalItems > 0) {
        e.preventDefault();
        if (cursor < results.projects.length) {
          const p = results.projects[cursor];
          onClose();
          router.push(`/projects/${p.slug}/`);
        } else {
          const link = results.links[cursor - results.projects.length];
          onClose();
          if (link.external) {
            window.open(link.href, "_blank", "noopener,noreferrer");
          } else {
            router.push(link.href);
          }
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, cursor, totalItems, results, onClose, router]);

  if (!open) return null;

  return (
    <div
      className={s.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick project launcher"
    >
      <div className={s.shell} onClick={(e) => e.stopPropagation()}>
        <div className={s.panel}>
          <div className={s.inputRow}>
            <MagnifyingGlass size={18} className={s.searchIcon} aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to any of 21 projects, tech stack, or link..."
              className={s.input}
              aria-label="Search projects and links"
            />
            <button
              type="button"
              className={s.closeBtn}
              onClick={onClose}
              aria-label="Close launcher"
            >
              <X size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className={s.body}>
            {totalItems === 0 ? (
              <div className={s.empty}>No projects match &ldquo;{query}&rdquo;</div>
            ) : (
              <>
                {results.projects.length > 0 && (
                  <div className={s.group}>
                    <div className={s.groupLabel}>
                      Projects {query ? `(${results.projects.length})` : "· Recent & Flagship"}
                    </div>
                    {results.projects.map((p, idx) => {
                      const active = idx === cursor;
                      const cat = primaryCat(p);
                      return (
                        <button
                          key={p.slug}
                          type="button"
                          className={`${s.item} ${active ? s.itemActive : ""}`}
                          onMouseEnter={() => setCursor(idx)}
                          onClick={() => {
                            onClose();
                            router.push(`/projects/${p.slug}/`);
                          }}
                        >
                          <span
                            className={s.itemIcon}
                            style={{ "--cat": COLORS[cat] } as React.CSSProperties}
                            aria-hidden="true"
                          >
                            <ProjectIcon slug={p.slug} size={16} />
                          </span>
                          <span className={s.itemText}>
                            <span className={s.itemName}>{p.name}</span>
                            <span className={s.itemSub}>{p.tagline}</span>
                          </span>
                          <span className={s.itemMeta}>{cat}</span>
                          <ArrowRight size={14} className={s.itemArrow} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {results.links.length > 0 && (
                  <div className={s.group}>
                    <div className={s.groupLabel}>Navigation &amp; Profiles</div>
                    {results.links.map((link, idx) => {
                      const flatIndex = results.projects.length + idx;
                      const active = flatIndex === cursor;
                      return (
                        <button
                          key={link.id}
                          type="button"
                          className={`${s.item} ${active ? s.itemActive : ""}`}
                          onMouseEnter={() => setCursor(flatIndex)}
                          onClick={() => {
                            onClose();
                            if (link.external) {
                              window.open(link.href, "_blank", "noopener,noreferrer");
                            } else {
                              router.push(link.href);
                            }
                          }}
                        >
                          <span className={s.itemText}>
                            <span className={s.itemName}>{link.label}</span>
                            <span className={s.itemSub}>{link.sub}</span>
                          </span>
                          {link.external ? (
                            <ArrowUpRight size={14} className={s.itemArrow} aria-hidden="true" />
                          ) : (
                            <ArrowRight size={14} className={s.itemArrow} aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          <div className={s.foot}>
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> navigate
            </span>
            <span>
              <kbd>↵</kbd> open
            </span>
            <span>
              <kbd>esc</kbd> close
            </span>
            <span className={s.footBrand}>
              <Command size={12} aria-hidden="true" /> Instant index
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
