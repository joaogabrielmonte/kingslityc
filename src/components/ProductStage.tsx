import React, { useEffect, useRef } from "react";
import {
  ArrowDown,
  Bell,
  ChevronDown,
  Folder,
  GitBranch,
  Layers,
  LayoutGrid,
  Palette,
  Search,
} from "lucide-react";
import { useProductScroll } from "../utils/useProductScroll";

const KPI_BARS = [42, 64, 52, 76, 58, 82, 68, 92, 78];

const PROJECTS = [
  { name: "Portal Corporativo", status: "Publicado", tone: "emerald", updated: "2h" },
  { name: "App Mobile Clientes", status: "Em revisão", tone: "blue", updated: "5h" },
  { name: "Integração Protheus", status: "Em produção", tone: "emerald", updated: "1d" },
  { name: "Design System K1", status: "Validado", tone: "slate", updated: "2d" },
] as const;

export function ProductStage() {
  const stageRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const glintRef = useRef<HTMLDivElement>(null);

  useProductScroll(stageRef);

  // Subtle pointer-reactive studio light across the dark KINGSLITYC signature card.
  // Runs directly on the compositor layer (transform only) and stays idle on touch/reduced-motion.
  useEffect(() => {
    const screen = screenRef.current;
    const glint = glintRef.current;
    if (!screen || !glint || typeof window.matchMedia !== "function") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return;

    let rafId = 0;
    let lastTime = 0;
    let active = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastTime ? Math.min(now - lastTime, 48) : 16;
      lastTime = now;
      const factor = 1 - Math.exp(-dt / 95);

      currentX += (targetX - currentX) * factor;
      currentY += (targetY - currentY) * factor;
      glint.style.transform = `translate3d(${(currentX * 36).toFixed(2)}%, ${(currentY * 36).toFixed(2)}%, 0)`;

      const settled =
        !active &&
        Math.abs(currentX - targetX) < 0.002 &&
        Math.abs(currentY - targetY) < 0.002;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        glint.style.transform = "translate3d(0%, 0%, 0)";
        lastTime = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reducedMotion.matches) return;
      const rect = screen.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      active = true;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      glint.style.opacity = "1";
      startLoop();
    };

    const onPointerLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      glint.style.opacity = "0";
      startLoop();
    };

    screen.addEventListener("pointermove", onPointerMove, { passive: true });
    screen.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      screen.removeEventListener("pointermove", onPointerMove);
      screen.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <figure className="product-stage" ref={stageRef}>
      <div className="product-stage-frame" aria-hidden="true">
        <div className="product-stage-cue">
          Role para abrir o notebook <ArrowDown size={15} />
        </div>

        {/* LAPTOP HARDWARE (3D SCROLL & LID OPENING MECHANICS UNTOUCHED) */}
        <div className="product-notebook">
          <div className="product-desktop">
            <div className="product-lid-back">
              <img src="/brand/symbol.svg" width="141" height="141" alt="" />
            </div>
            <div className="product-lid-front">
              <div className="product-notebook-camera" />

              {/* NOTEBOOK SCREEN: CRISP LIGHT WORKSPACE + KINGSLITYC BRAND KIT */}
              <div className="product-desktop-screen k-work-screen" ref={screenRef}>
                {/* LEFT SIDEBAR */}
                <aside className="k-work-sidebar">
                  <div className="k-sidebar-brand">
                    <img
                      src="/brand/logo.svg"
                      width="1208"
                      height="236"
                      alt=""
                      className="k-sidebar-logo"
                    />
                  </div>

                  <nav className="k-sidebar-nav">
                    <span className="k-nav-item is-active">
                      <LayoutGrid size={12} strokeWidth={1.8} />
                      Visão geral
                    </span>
                    <span className="k-nav-item">
                      <Folder size={12} strokeWidth={1.7} />
                      Projetos
                    </span>
                    <span className="k-nav-item">
                      <Layers size={12} strokeWidth={1.7} />
                      Sistemas
                    </span>
                    <span className="k-nav-item">
                      <GitBranch size={12} strokeWidth={1.7} />
                      Integrações
                    </span>
                    <span className="k-nav-item">
                      <Palette size={12} strokeWidth={1.7} />
                      Brand Kit
                    </span>
                  </nav>

                  {/* BRAND KIT SWATCH TILE (INSPIRED BY COLOR PALETTE CARD) */}
                  <div className="k-palette-tile">
                    <span className="k-palette-label">Paleta oficial</span>
                    <div className="k-palette-swatches">
                      <span className="k-swatch" style={{ background: "#111827" }} />
                      <span className="k-swatch" style={{ background: "#10B981" }} />
                      <span className="k-swatch" style={{ background: "#059669" }} />
                      <span className="k-swatch is-light" style={{ background: "#E5E7EB" }} />
                    </div>
                  </div>
                </aside>

                {/* MAIN WORKSPACE AREA */}
                <div className="k-work-main">
                  {/* TOP BAR */}
                  <header className="k-work-topbar">
                    <div className="k-topbar-left">
                      <img
                        src="/brand/symbol.svg"
                        width="18"
                        height="18"
                        alt=""
                        className="k-mobile-symbol"
                      />
                      <strong className="k-work-heading">Visão geral</strong>
                    </div>

                    <div className="k-topbar-right">
                      <span className="k-date-chip">
                        Mai 12 – Jun 12 <ChevronDown size={10} strokeWidth={2} />
                      </span>
                      <span className="k-icon-btn">
                        <Search size={10} strokeWidth={1.9} />
                      </span>
                      <span className="k-icon-btn">
                        <Bell size={10} strokeWidth={1.9} />
                      </span>
                      <span className="k-avatar-chip">KL</span>
                    </div>
                  </header>

                  {/* ROW 1: KPI METRIC CARDS */}
                  <div className="k-work-kpis">
                    {/* PRIMARY AREA CHART CARD */}
                    <div className="k-card k-kpi-wide">
                      <span className="k-kpi-label">Operação integrada</span>
                      <div className="k-kpi-row">
                        <strong className="k-kpi-value">R$ 248.560</strong>
                        <span className="k-kpi-delta">+18,4%</span>
                      </div>
                      <svg
                        className="k-area-chart"
                        viewBox="0 0 220 56"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient id="kAreaFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.16" />
                            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,48 C18,44 26,34 42,36 C58,38 66,24 84,29 C102,34 114,18 134,23 C152,27 166,10 186,15 C198,18 208,9 220,4 L220,56 L0,56 Z"
                          fill="url(#kAreaFill)"
                        />
                        <path
                          className="k-chart-line"
                          d="M0,48 C18,44 26,34 42,36 C58,38 66,24 84,29 C102,34 114,18 134,23 C152,27 166,10 186,15 C198,18 208,9 220,4"
                          fill="none"
                          stroke="#111827"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="k-chart-axis">
                        <span>Mai 12</span>
                        <span>Mai 19</span>
                        <span>Mai 26</span>
                        <span>Jun 02</span>
                        <span>Jun 09</span>
                      </div>
                    </div>

                    {/* BAR CHART CARD */}
                    <div className="k-card k-kpi-bars-card">
                      <span className="k-kpi-label">Entregas no prazo</span>
                      <div className="k-kpi-row">
                        <strong className="k-kpi-value">98,4%</strong>
                        <span className="k-kpi-delta">+6,2%</span>
                      </div>
                      <div className="k-mini-bars">
                        {KPI_BARS.map((height, idx) => (
                          <span
                            key={idx}
                            className={idx >= 7 ? "k-mini-bar is-accent" : "k-mini-bar"}
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* SECONDARY METRIC CARD (NATURALLY EXTENDS TO RIGHT EDGE) */}
                    <div className="k-card k-kpi-secondary">
                      <span className="k-kpi-label">Usuários</span>
                      <div className="k-kpi-row">
                        <strong className="k-kpi-value">1.245</strong>
                        <span className="k-kpi-delta">+19%</span>
                      </div>
                      <svg
                        className="k-spark-mini"
                        viewBox="0 0 100 44"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0,38 C16,35 24,25 38,28 C52,31 62,15 76,18 C86,20 93,10 100,6"
                          fill="none"
                          stroke="#334155"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* ROW 2: PROJECTS TABLE + DARK GRAPHITE KINGSLITYC SIGNATURE CARD */}
                  <div className="k-work-lower">
                    <div className="k-card k-projects-card">
                      <div className="k-card-header">
                        <strong>Projetos</strong>
                        <span>Ver todos</span>
                      </div>
                      <div className="k-table-head">
                        <span>Nome</span>
                        <span>Status</span>
                        <span>Atualizado</span>
                      </div>
                      <div className="k-table-body">
                        {PROJECTS.map((project) => (
                          <div className="k-table-row" key={project.name}>
                            <span className="k-row-name">{project.name}</span>
                            <span className={`k-status-pill tone-${project.tone}`}>
                              {project.status}
                            </span>
                            <span className="k-row-time">{project.updated}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* DARK GRAPHITE SIGNATURE BRAND CARD (DIRECT CONTRAST ANCHOR) */}
                    <div className="k-brand-card">
                      <div className="k-brand-glint" ref={glintRef} />
                      <div className="k-brand-reveal-sweep" />
                      <img
                        src="/brand/symbol-white.svg"
                        width="140"
                        height="140"
                        alt=""
                        className="k-brand-watermark"
                      />

                      <div className="k-brand-card-top">
                        <div className="k-brand-emblem-chip">
                          <img
                            src="/brand/symbol.svg"
                            width="24"
                            height="24"
                            alt=""
                          />
                        </div>
                        <span className="k-brand-accent-bar" />
                      </div>

                      <div className="k-brand-card-copy">
                        <strong>Software sob medida.</strong>
                        <span>
                          Design e engenharia para escalar sua operação com confiança.
                        </span>
                      </div>

                      <div className="k-brand-card-foot">
                        <span className="k-brand-cta">Explorar soluções</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="product-notebook-base">
            <div className="product-notebook-deck" />
            <div className="product-notebook-edge" />
          </div>
        </div>

        {/* PHONE HARDWARE (3D REVEAL & POSITIONING UNTOUCHED) */}
        <div className="product-phone">
          <div className="product-phone-screen k-phone-work">
            <div className="k-phone-island">
              <span className="k-phone-lens" />
            </div>

            <div className="k-phone-top">
              <div className="k-phone-id">
                <img src="/brand/symbol.svg" width="18" height="18" alt="" />
                <span>KINGSLITYC</span>
              </div>
              <span className="k-phone-avatar">KL</span>
            </div>

            {/* DARK GRAPHITE HERO CARD MATCHING NOTEBOOK */}
            <div className="k-phone-dark-card">
              <img
                src="/brand/symbol-white.svg"
                width="96"
                height="96"
                alt=""
                className="k-phone-watermark"
              />
              <span className="k-phone-accent-bar" />
              <strong>Do desafio à solução.</strong>
              <span>Web, mobile e ERP</span>
            </div>

            {/* CRISP WHITE KPI OVERVIEW CARD */}
            <div className="k-phone-kpi-card">
              <div className="k-phone-kpi-head">
                <span>Operação</span>
                <span className="k-kpi-delta">+18,4%</span>
              </div>
              <strong className="k-phone-kpi-num">R$ 248 mil</strong>
              <svg
                className="k-phone-chart"
                viewBox="0 0 120 34"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="kPhoneFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,29 C16,26 24,18 38,21 C52,24 64,12 80,15 C94,18 106,8 120,3 L120,34 L0,34 Z"
                  fill="url(#kPhoneFill)"
                />
                <path
                  d="M0,29 C16,26 24,18 38,21 C52,24 64,12 80,15 C94,18 106,8 120,3"
                  fill="none"
                  stroke="#111827"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* COMPACT PROJECT STATUS ROW */}
            <div className="k-phone-project">
              <span>Portal Corporativo</span>
              <span className="k-status-pill tone-emerald">Ativo</span>
            </div>

            <div className="k-phone-home-bar" />
          </div>
        </div>
      </div>

      <figcaption>
        Estudo de produto KINGSLITYC: sistemas web, mobile e integrações sob medida.
      </figcaption>
    </figure>
  );
}
