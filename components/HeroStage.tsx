"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import SpotlightCard from "./SpotlightCard";
import s from "./HeroStage.module.css";

type StageTab = "findra" | "prism" | "mcp";
type PrismTheme = "molten" | "circuit" | "crt";
type McpQueryKey = "auth" | "pdf" | "ntfs";

const MCP_DEMOS: Record<
  McpQueryKey,
  {
    prompt: string;
    latency: string;
    tokens: string;
    grepTokens: string;
    matches: Array<{ file: string; score: string; note: string }>;
  }
> = {
  auth: {
    prompt: "passwordless login & session encryption",
    latency: "380 ms",
    tokens: "640 tok",
    grepTokens: "37,200 tok",
    matches: [
      { file: "src/auth/verifyToken.ts:18", score: "0.94", note: "Passwordless token verification & cookie seal" },
      { file: "src/cloud/kmsSeal.ts:42", score: "0.89", note: "Document envelope encryption helper" },
      { file: "src/middleware/guard.ts:11", score: "0.84", note: "Session hydration & route boundary" },
    ],
  },
  pdf: {
    prompt: "page merge & redaction pipeline",
    latency: "410 ms",
    tokens: "590 tok",
    grepTokens: "34,800 tok",
    matches: [
      { file: "Core/PdfStreamMerger.cs:64", score: "0.96", note: "Lossless stream merge without re-encoding" },
      { file: "Core/RedactRegion.cs:29", score: "0.91", note: "Flattens vector & text objects in bounds" },
      { file: "UI/DocumentCanvas.axaml.cs:112", score: "0.83", note: "Zoom-invariant page viewport controller" },
    ],
  },
  ntfs: {
    prompt: "instant USN journal filename indexing",
    latency: "360 ms",
    tokens: "510 tok",
    grepTokens: "31,400 tok",
    matches: [
      { file: "Engine/MftScanner.cs:88", score: "0.97", note: "Reads NTFS MFT records directly on startup" },
      { file: "Engine/UsnWatcher.cs:41", score: "0.92", note: "Incremental live file rename & delete delta" },
      { file: "AI/LocalEmbedder.cs:54", score: "0.86", note: "Optional on-device vision & OCR model hook" },
    ],
  },
};

export default function HeroStage() {
  const [tab, setTab] = useState<StageTab>("findra");
  const [prismTheme, setPrismTheme] = useState<PrismTheme>("molten");
  const [mcpQuery, setMcpQuery] = useState<McpQueryKey>("ntfs");

  const activeMcp = MCP_DEMOS[mcpQuery];

  return (
    <SpotlightCard className={s.stageWrap} innerClassName={s.stageInner}>
      <div className={s.toolbar}>
        <div className={s.tabs} role="tablist" aria-label="Interactive product showcase">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "findra"}
            className={`${s.tab} ${tab === "findra" ? s.tabOn : ""}`}
            onClick={() => setTab("findra")}
          >
            <span className={s.tabNum}>01</span>
            <span>Findra</span>
            <span className={s.tabKind}>Desktop AI</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "prism"}
            className={`${s.tab} ${tab === "prism" ? s.tabOn : ""}`}
            onClick={() => setTab("prism")}
          >
            <span className={s.tabNum}>02</span>
            <span>Prism</span>
            <span className={s.tabKind}>GPU Cockpit</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "mcp"}
            className={`${s.tab} ${tab === "mcp" ? s.tabOn : ""}`}
            onClick={() => setTab("mcp")}
          >
            <span className={s.tabNum}>03</span>
            <span>Search MCP</span>
            <span className={s.tabKind}>Local RAG</span>
          </button>
        </div>

        <div className={s.stageLinks}>
          {tab === "findra" && (
            <>
              <Link href="/projects/findra/" className={s.detailLink}>
                Inspect Findra <ArrowRight size={13} weight="bold" aria-hidden="true" />
              </Link>
              <a
                href="https://findra-search.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={s.liveBtn}
              >
                Live <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
            </>
          )}
          {tab === "prism" && (
            <Link href="/projects/prism/" className={s.detailLink}>
              Inspect Prism <ArrowRight size={13} weight="bold" aria-hidden="true" />
            </Link>
          )}
          {tab === "mcp" && (
            <>
              <Link href="/projects/search-mcp/" className={s.detailLink}>
                Inspect Search MCP <ArrowRight size={13} weight="bold" aria-hidden="true" />
              </Link>
              <a
                href="https://www.npmjs.com/package/@liraz-sbz/search-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className={s.liveBtn}
              >
                npm <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </div>

      <div className={s.viewport}>
        {tab === "findra" && (
          <div className={s.findraPane}>
            <div className={s.findraMeta}>
              <div className={s.panePill}>Windows 10/11 · NTFS + Optional Local AI</div>
              <h2 className={s.paneTitle}>Findra — Windows search, but it works.</h2>
              <p className={s.paneCopy}>
                Sub-millisecond filename search across NTFS drives, plus on-device
                document text, visual photo search, and audio transcript search — zero
                cloud upload, zero telemetry, Apache 2.0 open source.
              </p>
              <div className={s.specPills}>
                <span>v0.4.3 Live</span>
                <span>NTFS Direct Index</span>
                <span>On-Device Models</span>
                <span>Apache 2.0</span>
              </div>
            </div>
            <div className={s.findraShot}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/textures/findra-screen.jpg"
                alt="Findra desktop app searching filenames, photos, documents, and voice notes locally"
                className={s.shotImg}
                loading="eager"
              />
            </div>
          </div>
        )}

        {tab === "prism" && (
          <div className={s.prismPane}>
            <div className={s.prismHeader}>
              <div>
                <div className={s.panePill}>.NET 10 · Avalonia · SkiaSharp GPU</div>
                <h2 className={s.paneTitle}>Interactive 1920×480 Hardware Cockpit</h2>
              </div>
              <div className={s.themeSwitch} role="group" aria-label="Preview Prism theme">
                {(["molten", "circuit", "crt"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`${s.themeBtn} ${prismTheme === t ? s.themeBtnOn : ""}`}
                    aria-pressed={prismTheme === t}
                    onClick={() => setPrismTheme(t)}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className={`${s.cockpit} ${s[`cockpit_${prismTheme}`]}`}>
              <div className={s.cockpitBezel}>
                <div className={s.cockpitTop}>
                  <span>PRISM ENGINE · SKIASHARP GPU</span>
                  <span>LIAN LI 8.8&quot; · 1920×480</span>
                  <span>THEME: {prismTheme.toUpperCase()}.JSON</span>
                </div>

                <div className={s.gauges}>
                  <div className={s.gaugeCard}>
                    <span className={s.gLabel}>CPU PACKAGE</span>
                    <span className={`${s.gVal} tabular`}>48°C</span>
                    <div className={s.barTrack}>
                      <span className={s.barFill} style={{ width: "54%" }} />
                    </div>
                    <span className={s.gSub}>LibreHardwareMonitor · 4.9 GHz</span>
                  </div>

                  <div className={s.gaugeCard}>
                    <span className={s.gLabel}>GPU CORE</span>
                    <span className={`${s.gVal} tabular`}>61°C</span>
                    <div className={s.barTrack}>
                      <span className={s.barFill} style={{ width: "74%" }} />
                    </div>
                    <span className={s.gSub}>Shader load 76% · 218 W</span>
                  </div>

                  <div className={s.gaugeCard}>
                    <span className={s.gLabel}>WINDOWS ETW FPS</span>
                    <span className={`${s.gVal} tabular`}>144</span>
                    <div className={s.barTrack}>
                      <span className={s.barFill} style={{ width: "92%" }} />
                    </div>
                    <span className={s.gSub}>No HWiNFO or RTSS required</span>
                  </div>

                  <div className={s.gaugeCard}>
                    <span className={s.gLabel}>WIDGETS &amp; HUB</span>
                    <span className={s.gValSm}>GameHub Ready</span>
                    <div className={s.widgetPills}>
                      <span>Clock</span>
                      <span>Open-Meteo</span>
                      <span>Recycle Bin</span>
                    </div>
                    <span className={s.gSub}>Transparent draggable overlays</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "mcp" && (
          <div className={s.mcpPane}>
            <div className={s.mcpTop}>
              <div>
                <div className={s.panePill}>TypeScript · LanceDB · BGE · DirectML GPU</div>
                <h2 className={s.paneTitle}>Try a local semantic query</h2>
              </div>
              <div className={s.queryRow} role="group" aria-label="Sample semantic queries">
                <button
                  type="button"
                  className={`${s.qBtn} ${mcpQuery === "ntfs" ? s.qBtnOn : ""}`}
                  onClick={() => setMcpQuery("ntfs")}
                >
                  &ldquo;NTFS index&rdquo;
                </button>
                <button
                  type="button"
                  className={`${s.qBtn} ${mcpQuery === "auth" ? s.qBtnOn : ""}`}
                  onClick={() => setMcpQuery("auth")}
                >
                  &ldquo;auth &amp; encryption&rdquo;
                </button>
                <button
                  type="button"
                  className={`${s.qBtn} ${mcpQuery === "pdf" ? s.qBtnOn : ""}`}
                  onClick={() => setMcpQuery("pdf")}
                >
                  &ldquo;PDF merge&rdquo;
                </button>
              </div>
            </div>

            <div className={s.mcpGrid}>
              <div className={s.mcpResults}>
                <div className={s.mcpBar}>
                  <span>query: &ldquo;{activeMcp.prompt}&rdquo;</span>
                  <span className="tabular">{activeMcp.latency} · 100% local</span>
                </div>
                {activeMcp.matches.map((m) => (
                  <div key={m.file} className={s.mcpRow}>
                    <div>
                      <div className={s.mcpFile}>{m.file}</div>
                      <div className={s.mcpNote}>{m.note}</div>
                    </div>
                    <span className={`${s.mcpScore} tabular`}>{m.score}</span>
                  </div>
                ))}
              </div>

              <div className={s.mcpCompare}>
                <div className={s.cmpLabel}>Context window footprint</div>
                <div className={s.cmpStat}>
                  <span className={`${s.cmpBig} tabular`}>58×</span>
                  <span className={s.cmpDesc}>fewer tokens than grep dumps</span>
                </div>
                <div className={s.cmpBars}>
                  <div>
                    <div className={s.cmpRowHead}>
                      <span>Search MCP</span>
                      <span className="tabular">{activeMcp.tokens}</span>
                    </div>
                    <div className={s.cmpTrack}>
                      <span className={s.cmpFillGood} style={{ width: "8%" }} />
                    </div>
                  </div>
                  <div>
                    <div className={s.cmpRowHead}>
                      <span>Raw grep dump</span>
                      <span className="tabular">{activeMcp.grepTokens}</span>
                    </div>
                    <div className={s.cmpTrack}>
                      <span className={s.cmpFillBad} style={{ width: "100%" }} />
                    </div>
                  </div>
                </div>
                <div className={s.cmpFoot}>
                  Drops into Claude Code, Cursor &amp; Windsurf · zero API keys
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
