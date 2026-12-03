import React, { useId } from "react";
import "../styles/scenes.css";

type SceneVariant =
  "ecosystem" | "software" | "integration" | "hardware" | "platform";
const descriptions: Record<SceneVariant, string> = {
  ecosystem: "Pessoas, processos e dados conectados por software sob medida.",
  software:
    "Uma arquitetura modular conecta a operação, a aplicação e os dados.",
  integration: "Uma camada de APIs conecta o ERP aos sistemas da empresa.",
  hardware:
    "Sensores, processamento e conectividade aproximam o físico do digital.",
  platform: "Uma mesma base conecta experiências web e mobile.",
};
const names: Record<SceneVariant, string> = {
  ecosystem: "Um ecossistema. Muitas possibilidades.",
  software: "Uma base. A sua maneira de trabalhar.",
  integration: "Sistemas diferentes. Uma operação conectada.",
  hardware: "Do sinal à decisão.",
  platform: "Experiências conectadas.",
};

function Node({
  x,
  y,
  title,
  sub,
  width = 210,
}: {
  x: number;
  y: number;
  title: string;
  sub?: string;
  width?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} className="scene-node">
      <rect width={width} height={sub ? 68 : 48} rx="10" />
      <circle cx="20" cy={sub ? 25 : 24} r="3" className="signal" />
      <text x="34" y={sub ? 29 : 29} className="node-title">
        {title}
      </text>
      {sub && (
        <text x="34" y="48" className="node-sub">
          {sub}
        </text>
      )}
    </g>
  );
}
function MobileSchematic({ variant }: { variant: SceneVariant }) {
  if (variant === "software")
    return (
      <svg
        className="scene-mobile"
        viewBox="0 0 380 245"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="24"
          y="22"
          width="332"
          height="200"
          rx="14"
          className="architecture-frame"
        />
        <path d="M24 58H356M190 106V178M122 106H258" className="scene-route" />
        <circle cx="43" cy="40" r="3" className="signal" />
        <text x="56" y="44" className="node-sub">
          ARQUITETURA SOB MEDIDA
        </text>
        <Node x={46} y={82} width={132} title="Sua operação" />
        <Node x={202} y={82} width={132} title="Aplicação" />
        <path d="M178 106H202M190 130V161" className="scene-route-active" />
        <Node x={111} y={160} width={158} title="Dados & acesso" />
      </svg>
    );
  if (variant === "platform")
    return (
      <svg
        className="scene-mobile"
        viewBox="0 0 380 270"
        fill="none"
        aria-hidden="true"
      >
        <path d="M165 140H300" className="scene-route-active" />
        <rect
          x="25"
          y="46"
          width="245"
          height="173"
          rx="12"
          className="device-shell"
        />
        <rect
          x="35"
          y="56"
          width="225"
          height="153"
          rx="5"
          className="device-screen"
        />
        <path d="M35 78H260" className="scene-route" />
        <circle cx="47" cy="67" r="2" className="signal" />
        <text x="56" y="70" className="node-sub">
          WEB
        </text>
        <rect
          x="49"
          y="95"
          width="51"
          height="96"
          rx="4"
          className="platform-panel"
        />
        <path d="M58 112H90M58 125H84M58 138H90" className="scene-route" />
        <circle cx="175" cy="141" r="43" className="scene-orbit" />
        <image
          href="/brand/symbol.svg"
          x="162"
          y="121"
          width="26"
          height="37"
        />
        <rect
          x="269"
          y="26"
          width="86"
          height="222"
          rx="18"
          className="device-shell"
        />
        <rect
          x="276"
          y="33"
          width="72"
          height="208"
          rx="12"
          className="device-screen"
        />
        <path d="M302 43H322" className="scene-route" />
        <circle cx="312" cy="127" r="26" className="scene-orbit" />
        <image
          href="/brand/symbol.svg"
          x="303"
          y="113"
          width="18"
          height="26"
        />
        <path
          d="M288 185H336M288 199H326M288 213H332"
          className="scene-route"
        />
      </svg>
    );
  if (variant === "hardware")
    return (
      <svg
        className="scene-mobile"
        viewBox="0 0 380 300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M105 66H190V100M190 200V239H275M86 150H122M258 150H300"
          className="scene-route-active"
        />
        <Node x={25} y={28} width={142} title="Sensores" />
        <Node x={212} y={235} width={142} title="Aplicações" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} className="chip-pins">
            <path
              d={`M${139 + i * 20} 88V108M${139 + i * 20} 192V212M120 ${101 + i * 19}H140M240 ${101 + i * 19}H260`}
            />
          </g>
        ))}
        <rect
          x="138"
          y="107"
          width="104"
          height="88"
          rx="5"
          className="core-tile"
        />
        <image
          href="/brand/symbol.svg"
          x="176"
          y="120"
          width="28"
          height="39"
        />
        <text x="190" y="181" textAnchor="middle" className="core-small">
          PROCESSAMENTO
        </text>
      </svg>
    );
  const integration = variant === "integration";
  const labels = integration
    ? ["ERP Protheus", "Integração via API", "Sua operação"]
    : ["Pessoas & processos", "Software sob medida", "Dados & possibilidades"];
  return (
    <svg
      className="scene-mobile"
      viewBox="0 0 380 350"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="190" cy="175" r="135" className="scene-orbit" />
      <circle cx="190" cy="175" r="95" className="scene-orbit" />
      <path d="M190 69V281M92 175H288" className="scene-route" />
      <path d="M190 85V265" className="scene-route-active" />
      <Node x={87} y={26} width={206} title={labels[0]} />
      <rect
        x="140"
        y="124"
        width="100"
        height="100"
        rx="22"
        className="core-tile"
      />
      {integration ? (
        <text x="190" y="181" textAnchor="middle" className="api-word">
          API
        </text>
      ) : (
        <>
          <image
            href="/brand/symbol.svg"
            x="170"
            y="147"
            width="40"
            height="55"
          />
        </>
      )}
      <Node x={87} y={278} width={206} title={labels[2]} />
      <circle cx="190" cy="96" r="4" className="signal" />
      <circle cx="190" cy="250" r="4" className="signal" />
      <text
        x="190"
        y="247"
        textAnchor="middle"
        className="mobile-connection-label"
      >
        {labels[1]}
      </text>
    </svg>
  );
}

export function TechnologyScene({
  variant = "ecosystem",
  className = "",
}: {
  variant?: SceneVariant;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <figure className={`technology-scene scene-${variant} ${className}`}>
      <div className="scene-meta">
        <span>
          <i />
          {variant === "hardware"
            ? "PHYSICAL / DIGITAL"
            : "KINGSLITYC / DIGITAL ENGINEERING"}
        </span>
        <span className="scene-meta-right">CONNECTION BY DESIGN</span>
      </div>
      <div
        className="scene-drawing"
        role="img"
        aria-label={descriptions[variant]}
      >
        <svg
          className="scene-desktop"
          viewBox="0 0 1000 390"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={id}
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r=".7" className="grid-point" />
            </pattern>
          </defs>
          <rect width="1000" height="390" fill={`url(#${id})`} />
          {variant === "ecosystem" && (
            <>
              <circle cx="500" cy="195" r="157" className="scene-orbit" />
              <circle cx="500" cy="195" r="115" className="scene-orbit" />
              <path
                d="M195 94H299Q327 94 345 120L394 186H606L655 120Q673 94 701 94H805M195 295H299Q327 295 345 269L394 204H606L655 269Q673 295 701 295H805M148 195H852"
                className="scene-route"
              />
              <path
                d="M195 94H299Q327 94 345 120L394 186H500M500 204H606L655 269Q673 295 701 295H805"
                className="scene-route-active"
              />
              <Node
                x={55}
                y={60}
                title="Pessoas"
                sub="Experiências intuitivas"
              />
              <Node
                x={735}
                y={60}
                title="Plataformas"
                sub="Web · Mobile · SaaS"
              />
              <Node
                x={55}
                y={261}
                title="Processos"
                sub="O seu negócio no centro"
              />
              <Node
                x={735}
                y={261}
                title="Integrações"
                sub="Dados em movimento"
              />
              <rect
                x="440"
                y="135"
                width="120"
                height="120"
                rx="26"
                className="core-tile"
              />
              <image
                href="/brand/symbol.svg"
                x="475"
                y="161"
                width="50"
                height="68"
              />
              <circle cx="324" cy="102" r="4" className="signal" />
              <circle cx="677" cy="287" r="4" className="signal" />
              <text
                x="500"
                y="362"
                textAnchor="middle"
                className="diagram-footnote"
              >
                PENSADO COMO UM TODO. CONSTRUÍDO PARA VOCÊ.
              </text>
            </>
          )}
          {variant === "software" && (
            <>
              <rect
                x="150"
                y="47"
                width="700"
                height="298"
                rx="18"
                className="architecture-frame"
              />
              <path d="M150 99H850" className="scene-route" />
              <circle cx="175" cy="74" r="3" className="signal" />
              <text x="190" y="79" className="node-sub">
                ARQUITETURA DA SOLUÇÃO
              </text>
              <text x="817" y="79" textAnchor="end" className="node-sub">
                SOB MEDIDA
              </text>
              <path
                d="M330 159H500V273H675M330 273H500V159H675"
                className="scene-route"
              />
              <path d="M330 159H500V273H675" className="scene-route-active" />
              <Node
                x={193}
                y={125}
                title="Sua operação"
                sub="Regras do negócio"
                width={220}
              />
              <Node
                x={587}
                y={125}
                title="Aplicação"
                sub="Módulos que fazem sentido"
                width={220}
              />
              <Node
                x={193}
                y={239}
                title="Acesso"
                sub="Pessoas e permissões"
                width={220}
              />
              <Node
                x={587}
                y={239}
                title="Dados"
                sub="Uma base organizada"
                width={220}
              />
              <circle cx="500" cy="216" r="25" className="core-tile" />
              <path d="m491 216 6 6 12-13" className="scene-route-active" />
            </>
          )}
          {variant === "integration" && (
            <>
              <path
                d="M266 115H350Q380 115 380 145V195H620V145Q620 115 650 115H734M266 280H350Q380 280 380 250V195M620 195V250Q620 280 650 280H734"
                className="scene-route"
              />
              <path
                d="M266 115H350Q380 115 380 145V195H620V250Q620 280 650 280H734"
                className="scene-route-active"
              />
              <Node
                x={60}
                y={81}
                title="ERP Protheus"
                sub="Processos empresariais"
              />
              <Node
                x={60}
                y={246}
                title="Banco de dados"
                sub="Informação estruturada"
              />
              <Node
                x={730}
                y={81}
                title="Plataformas web"
                sub="Portais e aplicações"
              />
              <Node
                x={730}
                y={246}
                title="Operação"
                sub="Fluxos sincronizados"
              />
              <rect
                x="435"
                y="130"
                width="130"
                height="130"
                rx="26"
                className="core-tile"
              />
              <text x="500" y="192" textAnchor="middle" className="api-word">
                API
              </text>
              <text x="500" y="219" textAnchor="middle" className="core-small">
                CONEXÃO SOB MEDIDA
              </text>
              <circle cx="380" cy="195" r="5" className="signal" />
              <circle cx="620" cy="195" r="5" className="signal" />
            </>
          )}
          {variant === "hardware" && (
            <>
              <path
                d="M130 102H330V150H407M130 287H330V240H407M593 150H675V102H870M593 240H675V287H870M500 44V107M500 283V346"
                className="scene-route"
              />
              <path
                d="M130 102H330V150H407M593 240H675V287H870"
                className="scene-route-active"
              />
              {Array.from({ length: 8 }, (_, i) => (
                <g key={i} className="chip-pins">
                  <path
                    d={`M${424 + i * 21} 107V125M${424 + i * 21} 265V283M407 ${126 + i * 20}H425M575 ${126 + i * 20}H593`}
                  />
                </g>
              ))}
              <rect
                x="425"
                y="125"
                width="150"
                height="140"
                rx="10"
                className="core-tile"
              />
              <rect
                x="443"
                y="143"
                width="114"
                height="104"
                rx="4"
                className="chip-inner"
              />
              <image
                href="/brand/symbol.svg"
                x="480"
                y="156"
                width="40"
                height="55"
              />
              <text x="500" y="231" textAnchor="middle" className="core-small">
                PROCESSAMENTO
              </text>
              <Node x={82} y={68} title="Sensores" sub="Coleta de sinais" />
              <Node
                x={82}
                y={253}
                title="Equipamentos"
                sub="Infraestrutura física"
              />
              <Node
                x={708}
                y={68}
                title="Conectividade"
                sub="Dados em movimento"
              />
              <Node
                x={708}
                y={253}
                title="Aplicações"
                sub="Monitoramento e gestão"
              />
            </>
          )}
          {variant === "platform" && (
            <>
              <path d="M215 195H785" className="scene-route-active" />
              <rect
                x="135"
                y="55"
                width="510"
                height="280"
                rx="18"
                className="device-shell"
              />
              <rect
                x="150"
                y="70"
                width="480"
                height="250"
                rx="9"
                className="device-screen"
              />
              <path d="M150 104H630" className="scene-route" />
              <circle cx="169" cy="87" r="3" className="signal" />
              <text x="184" y="91" className="node-sub">
                EXPERIÊNCIA WEB
              </text>
              <rect
                x="177"
                y="133"
                width="130"
                height="161"
                rx="8"
                className="platform-panel"
              />
              <path
                d="M200 160H282M200 180H264M200 200H275M200 250H264M200 270H248"
                className="scene-route"
              />
              <circle cx="455" cy="215" r="69" className="scene-orbit" />
              <circle cx="455" cy="215" r="45" className="scene-orbit" />
              <image
                href="/brand/symbol.svg"
                x="435"
                y="185"
                width="40"
                height="55"
              />
              <rect
                x="713"
                y="40"
                width="152"
                height="310"
                rx="27"
                className="device-shell"
              />
              <rect
                x="723"
                y="50"
                width="132"
                height="290"
                rx="20"
                className="device-screen"
              />
              <path d="M767 65H810" className="scene-route" />
              <circle cx="789" cy="170" r="45" className="scene-orbit" />
              <image
                href="/brand/symbol.svg"
                x="772"
                y="145"
                width="34"
                height="46"
              />
              <path
                d="M747 250H831M747 270H811M747 290H821"
                className="scene-route"
              />
              <text x="789" y="225" textAnchor="middle" className="node-sub">
                MOBILE
              </text>
            </>
          )}
        </svg>
        <MobileSchematic variant={variant} />
      </div>
      <figcaption>
        <strong>{names[variant]}</strong>
        <span>
          Visualização conceitual ·{" "}
          {variant === "platform" ? "web e mobile" : "arquitetura ilustrativa"}
        </span>
      </figcaption>
    </figure>
  );
}
