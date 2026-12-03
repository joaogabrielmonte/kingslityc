import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { TechnologyScene } from "../components/TechnologyScene";
import { ProjectCTA } from "../components/ProjectCTA";
import "../styles/solutions.css";

const capabilities = [
  {
    number: "01",
    title: "O trabalho flui. A operação também.",
    description:
      "Portais de clientes, dashboards e sistemas de gestão que deixam a informação no lugar certo e ajudam sua equipe a decidir e agir.",
    tags: ["Plataformas web", "Portais corporativos", "Dashboards"],
  },
  {
    number: "02",
    title: "Uma base. Muitas possibilidades.",
    description:
      "APIs e serviços organizados para conectar aplicações e evoluir com as necessidades da empresa. A arquitetura acompanha o que o negócio pede.",
    tags: ["APIs REST", "Microsserviços", "Integrações"],
  },
  {
    number: "03",
    title: "Dados que trabalham em conjunto.",
    description:
      "Modelagem e integração de bancos de dados para manter informações consistentes entre sistemas, sem perder a visão do todo.",
    tags: ["PostgreSQL", "SQL Server", "Oracle"],
  },
];

export function SistemasPage() {
  return (
    <div className="solution-page systems-page page-transition">
      <section className="systems-hero">
        <div className="container">
          <div className="systems-hero-copy">
            <span className="eyebrow">SISTEMAS SOB ENCOMENDA</span>
            <h1 className="display-title">
              Seu jeito de trabalhar.
              <br />
              <span>Em forma de software.</span>
            </h1>
            <p className="lead">
              Sistemas, portais e plataformas que simplificam a operação.
              <br className="solutions-desktop-break" /> Pensados para a sua
              empresa. Preparados para o próximo passo.
            </p>
            <div className="solution-actions">
              <Link to="/contato" className="btn btn-primary">
                Vamos desenhar sua solução <ArrowUpRight size={17} />
              </Link>
              <a href="#possibilidades" className="text-link">
                Explore as possibilidades <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="systems-hero-scene">
            <TechnologyScene variant="software" />
          </div>
          <div className="systems-hero-footnote">
            <span>DA OPERAÇÃO À EXPERIÊNCIA.</span>
            <span>Estratégia, interface e engenharia na mesma direção.</span>
          </div>
        </div>
      </section>

      <section className="section systems-editorial" id="possibilidades">
        <div className="container">
          <div className="systems-intro">
            <div>
              <span className="eyebrow">FEITO PARA FAZER SENTIDO</span>
              <h2 className="section-title">
                Seu processo não cabe
                <br />
                em uma solução pronta.
              </h2>
            </div>
            <p className="body-copy">
              Por isso, começamos entendendo como sua empresa funciona. A partir
              daí, transformamos regras, informações e tarefas em uma
              experiência clara para quem vai usar.
            </p>
          </div>
          <div className="systems-capabilities">
            {capabilities.map((item) => (
              <article className="systems-capability" key={item.number}>
                <span className="capability-index">{item.number}</span>
                <h3>{item.title}</h3>
                <div>
                  <p>{item.description}</p>
                  <ul className="solution-tags">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="systems-platform-section">
        <div className="container systems-platform-layout">
          <div className="systems-platform-label">
            <span className="eyebrow">UMA EXPERIÊNCIA, EM CADA TELA</span>
            <h2 className="section-title">
              Uma experiência.
              <br />
              Em cada tela.
            </h2>
            <p className="body-copy">
              Interfaces responsivas e organização de dados pensadas para as
              pessoas. Do portal ao painel de gestão, cada detalhe deve ajudar a
              realizar uma tarefa.
            </p>
            <Link to="/#projetos" className="text-link">
              Conheça nossos projetos <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="systems-platform-visual">
            <TechnologyScene variant="platform" />
          </div>
        </div>
      </section>
      <ProjectCTA />
    </div>
  );
}
