import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EngineeringSurface } from "../components/EngineeringSurface";
import { ProjectCTA } from "../components/ProjectCTA";
import "../styles/solutions.css";
import "../styles/hardware-visual.css";

export function HardwarePage() {
  return (
    <div className="solution-page hardware-page page-transition">
      <section className="hardware-hero">
        <div className="container hardware-hero-layout">
          <div className="hardware-hero-copy">
            <span className="eyebrow">
              HARDWARE · SISTEMAS EMBARCADOS · IoT
            </span>
            <h1 className="display-title">
              Engenharia física.
              <br />
              <span>Precisão digital.</span>
            </h1>
            <p className="lead">
              Sistemas embarcados, sensores e infraestrutura conectados à sua
              operação. Da integração de equipamentos ao cuidado com servidores.
            </p>
            <Link to="/contato" className="btn btn-primary">
              Conte o seu desafio <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hardware-hero-scene">
            <EngineeringSurface />
          </div>
        </div>
        <div className="container hardware-material-note">
          <span className="material-note-line" aria-hidden="true" />
          <p><strong>Conectar o físico. Simplificar a operação.</strong> Hardware e software na mesma direção.</p>
        </div>
      </section>

      <section className="section hardware-connected">
        <div className="container hardware-connected-layout">
          <div>
            <span className="eyebrow">DO SINAL À INFORMAÇÃO</span>
            <h2 className="section-title">
              O mundo físico
              <br />
              também tem dados.
            </h2>
          </div>
          <div>
            <p className="body-copy">
              Desenvolvemos projetos em placas embarcadas para automação, coleta
              de dados por sensores e comunicação entre equipamentos e sistemas.
            </p>
            <p className="body-copy">
              A solução parte do ambiente real: o que precisa ser medido,
              conectado ou automatizado.
            </p>
            <ul className="hardware-use-cases">
              <li>Coleta de dados por sensores</li>
              <li>Automação de equipamentos</li>
              <li>Conexão com aplicações da empresa</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="hardware-infrastructure dark-section">
        <div className="container">
          <div className="hardware-infrastructure-heading">
            <span className="eyebrow">A BASE DA SUA OPERAÇÃO</span>
            <h2 className="section-title">
              A tecnologia precisa
              <br />
              de uma boa estrutura.
            </h2>
          </div>
          <div className="hardware-service">
            <div className="hardware-service-index">
              01<span>INFRAESTRUTURA</span>
            </div>
            <div>
              <h3>
                Dimensionada para
                <br />o que você precisa.
              </h3>
              <p>
                Montagem e dimensionamento de servidores dedicados para bancos
                de dados, ERPs e aplicações corporativas. Uma infraestrutura
                alinhada ao uso da sua empresa.
              </p>
            </div>
            <ul>
              <li>Levantamento de necessidades</li>
              <li>Dimensionamento de equipamentos</li>
              <li>Montagem sob encomenda</li>
            </ul>
          </div>
          <div className="hardware-service">
            <div className="hardware-service-index">
              02<span>MANUTENÇÃO</span>
            </div>
            <div>
              <h3>
                Cuidar da base.
                <br />
                Preservar a continuidade.
              </h3>
              <p>
                Manutenção física preventiva e corretiva de servidores e
                equipamentos, com diagnóstico térmico, higienização e
                recuperação de componentes.
              </p>
            </div>
            <ul>
              <li>Diagnóstico de equipamentos</li>
              <li>Manutenção preventiva</li>
              <li>Intervenções corretivas</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="hardware-diagnostic">
        <div className="container">
          <div>
            <span className="eyebrow">O PRIMEIRO PASSO É ENTENDER</span>
            <h2>
              O que a sua operação
              <br />
              precisa conectar?
            </h2>
          </div>
          <div>
            <p>
              Conte sobre seus equipamentos, o ambiente e o que precisa
              melhorar. Vamos avaliar o caminho para o seu projeto.
            </p>
            <Link to="/contato" className="text-link">
              Solicitar uma avaliação <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <ProjectCTA />
    </div>
  );
}
