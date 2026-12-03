import React, { useEffect, useId, useRef, useState } from "react";
import "../styles/protheus-visual.css";

const strands = Array.from({ length: 42 }, (_, index) => {
  const offset = index - 20;
  return `M -110 ${730 + offset * 5.2}
    C ${185 + offset * 1.6} ${745 + offset * 2.1},
      ${183 - offset * 1.9} ${140 + offset * 7.3},
      ${532 + offset * .7} ${164 + offset * 6.6}
    C ${798 + offset * 3.3} ${180 + offset * 6.1},
      ${867 + offset * 2.7} ${777 - offset * 4.5},
      1320 ${380 + offset * 7.2}`;
});

interface ProtheusFlowArtworkProps {
  className?: string;
}

/** Original decorative vector field: a flowing surface, never a product diagram. */
export function ProtheusFlowArtwork({ className = "" }: ProtheusFlowArtworkProps) {
  const id = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { rootMargin: "50px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={rootRef} className={`protheus-flow-artwork ${className}`} data-active={active} role="img" aria-label="Composição abstrata autoral: superfícies e fluxos sutis representam a conexão entre processos digitais.">
      <svg viewBox="0 0 1200 900" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-surface`} x1="170" y1="690" x2="1080" y2="280" gradientUnits="userSpaceOnUse">
            <stop stopColor="#253144" stopOpacity=".15" />
            <stop offset=".31" stopColor="#8C9BAA" stopOpacity=".38" />
            <stop offset=".58" stopColor="#3F5263" stopOpacity=".34" />
            <stop offset=".82" stopColor="#677C87" stopOpacity=".48" />
            <stop offset="1" stopColor="#253144" stopOpacity=".05" />
          </linearGradient>
          <linearGradient id={`${id}-energy`} x1="60" y1="630" x2="1110" y2="370" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" stopOpacity="0" />
            <stop offset=".31" stopColor="#10B981" stopOpacity=".7" />
            <stop offset=".63" stopColor="#86D9BF" stopOpacity=".85" />
            <stop offset=".88" stopColor="#059669" stopOpacity=".45" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${id}-light`} cx="0" cy="0" r="1" gradientTransform="translate(641 415) rotate(12) scale(375 240)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" stopOpacity=".075" />
            <stop offset="1" stopColor="#111827" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="641" cy="415" rx="450" ry="310" fill={`url(#${id}-light)`} />
        <g stroke={`url(#${id}-surface)`} strokeWidth=".85">
          {strands.map((strand, index) => <path key={index} d={strand} />)}
        </g>
        <g stroke={`url(#${id}-energy)`}>
          {[10, 20, 31].map((index, position) => <React.Fragment key={index}>
            <path d={strands[index]} strokeWidth={position === 1 ? 1.35 : .8} opacity={position === 1 ? .85 : .45} />
            <path className={`protheus-energy protheus-energy-${position}`} d={strands[index]} strokeWidth="1.7" pathLength="1000" />
          </React.Fragment>)}
        </g>
        <g stroke="#667687" strokeWidth=".65" opacity=".12">
          <path d="M -60 740 C 120 1000 690 920 1060 580 S 1250 230 1300 250" />
          <path d="M -70 755 C 110 1015 700 935 1070 595 S 1260 245 1310 265" />
          <path d="M -80 770 C 100 1030 710 950 1080 610 S 1270 260 1320 280" />
        </g>
      </svg>
    </div>
  );
}

