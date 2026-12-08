"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import s from "./HomeFilter.module.css";
import ProjectList from "./ProjectList";
import { PROJECTS } from "@/lib/projects";
import { LANE_ORDER, sortByDateDesc } from "@/lib/helpers";
import type { Project } from "@/lib/types";

const CATS = ["All", ...LANE_ORDER] as const;
type SortMode = "newest" | "alpha";

const BY_DATE = sortByDateDesc(PROJECTS);

function countForCategory(cat: string): number {
  if (cat === "All") return PROJECTS.length;
  return PROJECTS.filter((p) => p.cats.includes(cat as never)).length;
}

function matchesQuery(p: Project, q: string): boolean {
  if (!q) return true;
  const hay = `${p.name} ${p.tagline} ${p.short ?? ""} ${p.desc} ${p.tech.join(" ")} ${p.cats.join(" ")}`.toLowerCase();
  return hay.includes(q);
}

export default function HomeFilter() {
  const [active, setActive] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const [sort, setSort] = useState<SortMode>("newest");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = BY_DATE.filter(
      (p) => (active === "All" || p.cats.includes(active as never)) && matchesQuery(p, q)
    );
    if (sort === "alpha") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [active, query, sort]);

  const liveCount = useMemo(() => list.filter((p) => p.live).length, [list]);
  const hasFilters = active !== "All" || query.trim().length > 0;

  return (
    <section className={s.section} id="projects" aria-labelledby="archive-heading">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className={s.kicker}>03 / Complete archive</p>
            <h2 id="archive-heading" className={s.heading}>
              All {PROJECTS.length} shipped projects
            </h2>
          </div>
          <p className={`${s.summary} tabular`} aria-live="polite">
            Showing <strong>{list.length}</strong> of {PROJECTS.length} ·{" "}
            <strong>{liveCount}</strong> live
          </p>
        </div>

        <div className={s.controls}>
          <div className={s.topBar}>
            <div className={s.searchWrap}>
              <MagnifyingGlass size={16} className={s.searchIcon} aria-hidden="true" />
              <label htmlFor="project-search" className={s.srOnly}>
                Search projects
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, stack, or domain..."
                className={s.search}
              />
              {query && (
                <button
                  type="button"
                  className={s.clearBtn}
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className={s.sortGroup} role="group" aria-label="Sort projects">
              <button
                type="button"
                className={`${s.sortBtn} ${sort === "newest" ? s.sortOn : ""}`}
                aria-pressed={sort === "newest"}
                onClick={() => setSort("newest")}
              >
                Newest
              </button>
              <button
                type="button"
                className={`${s.sortBtn} ${sort === "alpha" ? s.sortOn : ""}`}
                aria-pressed={sort === "alpha"}
                onClick={() => setSort("alpha")}
              >
                A–Z
              </button>
            </div>
          </div>

          <div className={s.chips} role="group" aria-label="Filter projects by category">
            {CATS.map((c) => {
              const isSelected = c === active;
              return (
                <button
                  key={c}
                  type="button"
                  className={`${s.chip} ${isSelected ? s.on : ""}`}
                  aria-pressed={isSelected}
                  aria-label={c}
                  onClick={() => setActive(c)}
                >
                  <span>{c}</span>
                  <span className={`${s.chipCount} tabular`} aria-hidden="true">
                    {countForCategory(c)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {list.length > 0 ? (
          <div className={s.frame}>
            <ProjectList projects={list} />
          </div>
        ) : (
          <div className={s.empty}>
            <p className={s.emptyTitle}>No matching projects</p>
            <p className={s.emptySub}>
              Try a different keyword or switch back to all categories.
            </p>
            {hasFilters && (
              <button
                type="button"
                className={s.resetBtn}
                onClick={() => {
                  setActive("All");
                  setQuery("");
                }}
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
