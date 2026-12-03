import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectArtwork({ kind }: { kind: "time" | "event" }) {
  return (
    <div
      className={`project-art project-art-${kind}`}
      role="img"
      aria-label={
        kind === "time"
          ? "Diagrama conceitual de jornadas de trabalho ligadas a uma plataforma multiempresa."
          : "Diagrama conceitual do convite digital ao check-in de um evento."
      }
    >
      <svg viewBox="0 0 500 240" fill="none" aria-hidden="true">
        {kind === "time" ? (
          <>
            <circle cx="250" cy="112" r="67" className="project-art-line" />
            <circle cx="250" cy="112" r="50" className="project-art-line" />
            <path d="M250 73V112L276 128" className="project-art-accent" />
            <path
              d="M92 112H182M318 112H408M250 180V202"
              className="project-art-line"
            />
            <rect
              x="48"
              y="87"
              width="100"
              height="50"
              rx="8"
              className="project-art-tile"
            />
            <rect
              x="352"
              y="87"
              width="100"
              height="50"
              rx="8"
              className="project-art-tile"
            />
            <text x="98" y="116" textAnchor="middle">
              EMPRESAS
            </text>
            <text x="402" y="116" textAnchor="middle">
              JORNADAS
            </text>
            <circle cx="166" cy="112" r="3" className="project-art-dot" />
            <circle cx="335" cy="112" r="3" className="project-art-dot" />
            <text x="250" y="223" textAnchor="middle">
              UMA PLATAFORMA. OPERAÇÕES INDEPENDENTES.
            </text>
          </>
        ) : (
          <>
            <path d="M126 112H378" className="project-art-line" />
            <rect
              x="50"
              y="62"
              width="122"
              height="100"
              rx="12"
              className="project-art-tile"
            />
            <path
              d="m79 86 32 25 32-25M79 86H143V137H79Z"
              className="project-art-accent"
            />
            <rect
              x="202"
              y="78"
              width="96"
              height="68"
              rx="12"
              className="project-art-tile"
            />
            <path d="m235 113 10 10 21-23" className="project-art-accent" />
            <rect
              x="328"
              y="62"
              width="122"
              height="100"
              rx="12"
              className="project-art-tile"
            />
            <path
              d="M359 84H371V96H359ZM389 84H411V106H389ZM359 114H381V136H359ZM395 120H411V136H395Z"
              className="project-art-accent"
            />
            <text x="111" y="191" textAnchor="middle">
              CONVITE
            </text>
            <text x="250" y="191" textAnchor="middle">
              ACESSO
            </text>
            <text x="389" y="191" textAnchor="middle">
              CHECK-IN
            </text>
          </>
        )}
      </svg>
      <span className="project-art-caption">
        Representação conceitual do projeto
      </span>
    </div>
  );
}
export function CasesSucesso() {
  return (
    <section className="section projects-section" id="projetos">
      <div className="container">
        <div className="section-top">
          <div>
            <p className="eyebrow">DO DESAFIO À SOLUÇÃO</p>
            <h2 className="section-title">
              Ideias que
              <br />
              ganharam forma.
            </h2>
          </div>
          <p className="body-copy">
            Diferentes negócios. Diferentes necessidades.
            <br />O mesmo cuidado em cada construção.
          </p>
        </div>
        <div className="featured-projects">
          {projects.slice(0, 2).map((project, index) => (
            <article className="featured-project" key={project.title}>
              <ProjectArtwork kind={index === 0 ? "time" : "event"} />
              <div className="project-info">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>
                  {index === 0
                    ? "Controle de jornada para múltiplas empresas. Uma plataforma, com dados separados para cada operação."
                    : "Do convite digital ao check-in. Cadastro, envio e controle de acesso conectados."}
                </p>
                <details className="project-details">
                  <summary>
                    Conheça a solução <span aria-hidden="true">+</span>
                  </summary>
                  <div>
                    <p>{project.description}</p>
                    <ul>
                      {project.results.map((result) => (
                        <li key={result}>{result}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
        <div className="other-projects">
          <span className="other-projects-label">
            OUTRAS FORMAS DE TRANSFORMAR.
          </span>
          {projects.slice(2).map((project) => (
            <details className="project-row" key={project.title}>
              <summary>
                <span>{project.title}</span>
                <span className="project-category">{project.category}</span>
                <span className="project-expand" aria-hidden="true">
                  +
                </span>
              </summary>
              <div>
                <p>{project.description}</p>
                <ul>
                  {project.results.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
        <Link className="text-link projects-contact" to="/contato">
          O próximo projeto pode ser o seu <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
