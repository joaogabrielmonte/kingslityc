import React, { useEffect, useId, useState } from "react";
import "../styles/hardware-visual.css";

/** A planar material-and-signal composition, not a device or a system diagram. */
export function EngineeringSurface() {
  const id = useId().replace(/:/g, "");
  const [active, setActive] = useState(false);
  const [element, setElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!element) return;
    let inView = false;
    const update = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { rootMargin: "40px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [element]);

  const paths = Array.from({ length: 13 }, (_, i) =>
    `M-12 ${427 + i * 10}H${116 + i * 5}L${352 + i * 5} ${191 + i * 10}H744`,
  );

  return (
    <figure ref={setElement} className="engineering-surface" data-active={active}>
      <svg viewBox="0 0 720 610" role="img" aria-labelledby={id + "-title " + id + "-desc"}>
        <title id={id + "-title"}>Do sinal à operação.</title>
        <desc id={id + "-desc"}>Estudo editorial de superfícies em grafite, recortes geométricos e trilhas lineares. Um sinal esmeralda atravessa as camadas e representa a conexão entre engenharia física e aplicações digitais.</desc>
        <defs>
          <linearGradient id={id + "-graphite"} x1="250" y1="70" x2="685" y2="530" gradientUnits="userSpaceOnUse">
            <stop stopColor="#24312E" /><stop offset=".48" stopColor="#111827" /><stop offset="1" stopColor="#18211F" />
          </linearGradient>
          <linearGradient id={id + "-signal"} x1="0" y1="430" x2="720" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" stopOpacity=".05" /><stop offset=".32" stopColor="#059669" /><stop offset=".65" stopColor="#10B981" /><stop offset="1" stopColor="#10B981" stopOpacity=".25" />
          </linearGradient>
          <pattern id={id + "-surface"} width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 .5H4" stroke="#F8FAFC" strokeWidth=".4" opacity=".055" />
          </pattern>
          <clipPath id={id + "-main"}><path d="M342 55H678V432L550 560H214V183Z" /></clipPath>
          <clipPath id={id + "-lower"}><path d="M34 502L259 277H494L269 502Z" /></clipPath>
        </defs>

        <g className="signal-surface-planes">
          <path d="M338 55H678V432L550 560H214V183Z" fill={"url(#" + id + "-graphite)"} />
          <path d="M338 55H678M214 183L342 55" stroke="#53665C" strokeWidth=".7" />
          <path d="M338 55H678V432L550 560H214V183Z" fill={"url(#" + id + "-surface)"} />
          <path d="M65 340L298 107H536L303 340Z" fill="#EDF1EF" />
          <path d="M65 340L298 107H536" fill="none" stroke="#D4DDD8" strokeWidth=".8" />
          <path d="M34 502L259 277H494L269 502Z" fill="#1E2B27" />
          <path d="M34 502L259 277H494" fill="none" stroke="#61766B" strokeWidth=".65" />
          <path d="M34 502L259 277H494L269 502Z" fill={"url(#" + id + "-surface)"} />
        </g>

        <g fill="none" stroke="#B9CAC1" strokeWidth=".8" opacity=".65">
          {paths.map((d, i) => <path d={d} key={i} />)}
        </g>
        <g clipPath={"url(#" + id + "-main)"} fill="none" stroke="#D4DDD8" strokeWidth=".8" opacity=".23">
          {paths.map((d, i) => <path d={d} key={i} />)}
          <path d="M412 26V144L560 292V590M426 26V138L574 286V590M440 26V132L588 280V590" stroke="#536B5F" strokeWidth=".75" />
        </g>
        <g clipPath={"url(#" + id + "-lower)"} fill="none" stroke="#D4DDD8" strokeWidth=".8" opacity=".28">
          {paths.map((d, i) => <path d={d} key={i} />)}
        </g>
        <path d="M-10 487H146L382 251H744" fill="none" stroke={"url(#" + id + "-signal)"} strokeWidth="2" />
        <path className="material-signal" d="M-10 487H146L382 251H744" fill="none" stroke="#6BE0B5" strokeWidth="2" />
        <path d="M24 565H154M24 573H95" stroke="#B7C8BD" strokeWidth=".7" />
        <path d="M613 73H658M658 73V118" fill="none" stroke="#759687" strokeWidth=".8" />
        <path d="M220 558H297" stroke="#10B981" strokeWidth="2" />
        <text x="19" y="88" className="material-micro-label">ENGENHARIA APLICADA</text>
        <text x="19" y="106" className="material-micro-label material-micro-label-muted">FÍSICO / DIGITAL</text>
      </svg>
      <figcaption><span>Do sinal à operação.</span><small>Composição conceitual de engenharia.</small></figcaption>
    </figure>
  );
}

