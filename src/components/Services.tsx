import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { TechnologyScene } from "./TechnologyScene";
import { ProtheusFlowArtwork } from "./ProtheusFlowArtwork";
export function Services() {
  return (
    <div id="solucoes">
      <section className="section software-showcase" id="servicos">
        <div className="container split-layout">
          <div className="showcase-copy">
            <p className="eyebrow">01 / SISTEMAS SOB MEDIDA</p>
            <h2 className="section-title">
              Seu jeito de operar.
              <br />
              Nosso ponto
              <br className="desktop-break" /> de partida.
            </h2>
            <p className="body-copy">
              Menos adaptações à ferramenta. Mais tecnologia adaptada a você.
              Criamos sistemas de gestão, plataformas SaaS e portais que
              acompanham a sua operação.
            </p>
            <Link className="text-link" to="/sistemas">
              Conheça o que podemos construir <ArrowUpRight size={17} />
            </Link>
            <div className="tech-tags">
              <span>Sistemas de gestão</span>
              <span>Web & SaaS</span>
            </div>
          </div>
          <TechnologyScene variant="software" />
        </div>
      </section>
      <section className="section dark-section integration-showcase">
        <div className="container">
          <div className="integration-heading">
            <div>
              <p className="eyebrow">02 / INTEGRAÇÕES & ERP</p>
              <h2 className="section-title">
                Tudo conectado.
                <br />
                <span>Sem complicar.</span>
              </h2>
            </div>
            <div>
              <p className="body-copy">
                Seu ERP, suas aplicações e seus dados falando a mesma língua.
                Desenvolvemos integrações e rotinas para o TOTVS Protheus e
                outros sistemas.
              </p>
              <Link className="text-link" to="/protheus">
                Explore as conexões <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <ProtheusFlowArtwork className="home-integration-art" />
        </div>
      </section>
      <section className="section platform-showcase">
        <div className="container">
          <div className="platform-heading">
            <p className="eyebrow">03 / EXPERIÊNCIAS WEB & MOBILE</p>
            <h2 className="section-title">
              Perto de quem importa.
              <br />
              Onde quer que esteja.
            </h2>
            <p>
              Experiências digitais para conectar sua empresa,
              <br className="desktop-break" /> seus clientes e sua equipe.
            </p>
          </div>
          <TechnologyScene variant="platform" />
          <div className="platform-bottom">
            <Link to="/contato" className="text-link">
              Vamos pensar na sua plataforma <ArrowUpRight size={17} />
            </Link>
            <Link to="/hardware" className="text-link hardware-link">
              E quando o digital encontra o físico? <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
