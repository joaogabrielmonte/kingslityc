import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import { ProtheusFlowArtwork } from "../components/ProtheusFlowArtwork";
import { ProjectCTA } from "../components/ProjectCTA";
import "../styles/solutions.css";
import "../styles/protheus-visual.css";

const modules = [
  {
    title: "Faturamento e vendas",
    subtitle: "Processos e regras do seu negócio.",
    description:
      "Customização de rotinas, regras de validação e relatórios para acompanhar a operação comercial.",
    items: [
      "Pedidos de venda",
      "Validação de regras de negócio",
      "Relatórios operacionais e gerenciais",
    ],
  },
  {
    title: "Estoque e operação",
    subtitle: "Informação conectada ao movimento.",
    description:
      "Integrações para ligar a operação de estoque a coletores WMS, aplicações externas e interfaces sob medida.",
    items: [
      "Movimentações e inventário",
      "Integração com coletores WMS",
      "Conexão com aplicações da empresa",
    ],
  },
  {
    title: "Financeiro e gestão",
    subtitle: "Menos tarefas isoladas. Mais visão.",
    description:
      "Desenvolvimento e otimização de rotinas financeiras, conciliação e troca de informações entre sistemas.",
    items: [
      "Contas a pagar e a receber",
      "Conciliação e arquivos CNAB",
      "Dados para acompanhamento gerencial",
    ],
  },
];

export function ProtheusPage() {
  return (
    <div className="solution-page protheus-page protheus-visual-page page-transition">
      <section className="connectivity-hero">
        <div className="connectivity-hero-art"><ProtheusFlowArtwork /></div>
        <div className="container">
          <div className="connectivity-hero-main">
            <div className="connectivity-hero-copy">
              <span className="eyebrow">ENGENHARIA KINGSLITYC · TOTVS PROTHEUS</span>
              <h1>Seu ERP.<br /><span>Mais conectado.</span></h1>
              <p className="lead">Aproximamos o Protheus do jeito que sua empresa trabalha. Com integrações, rotinas e interfaces feitas para a sua operação.</p>
              <Link to="/contato" className="btn btn-primary">Converse sobre seu ambiente <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className="connectivity-hero-baseline">
            <div><strong>AdvPL / TL++</strong><span>APIs REST</span><span>Dados conectados</span></div>
            <p>Desenvolvimento KINGSLITYC para ambientes TOTVS Protheus.</p>
          </div>
        </div>
      </section>

      <section className="protheus-bridge">
        <div className="container">
          <div className="protheus-bridge-heading">
            <div><p className="eyebrow">SEU ECOSSISTEMA, EM CONJUNTO</p><h2 className="section-title">Os sistemas conversam.<br />O negócio avança.</h2></div>
            <p className="body-copy">A informação ganha valor quando chega aonde precisa. Conectamos o ERP às aplicações que fazem parte da sua rotina, com menos etapas manuais e mais continuidade entre processos.</p>
          </div>
          <ul className="protheus-integration-list">
            <li><span>01</span><h3>Operação conectada.</h3><p>E-commerce, CRM e WMS em comunicação com o ambiente Protheus e as rotinas da sua empresa.</p></li>
            <li><span>02</span><h3>Regras respeitadas.</h3><p>APIs, pontos de entrada e customizações desenvolvidos para as particularidades de cada processo.</p></li>
            <li><span>03</span><h3>Informação em movimento.</h3><p>Dados disponíveis para relatórios, interfaces e decisões que fazem parte da operação.</p></li>
          </ul>
        </div>
      </section>

      <section className="protheus-modules-section">
        <div className="container protheus-modules-layout">
          <div>
            <span className="eyebrow">ONDE PODEMOS ATUAR</span>
            <h2 className="section-title">
              A evolução acontece
              <br />
              na sua operação.
            </h2>
            <p className="body-copy">
              Customizações, pontos de entrada, relatórios e integrações para os
              processos que sua equipe precisa melhorar.
            </p>
          </div>
          <div className="protheus-modules">
            {modules.map((module, index) => (
              <details
                key={module.title}
                className="protheus-module"
                open={index === 0}
              >
                <summary>
                  <span className="module-index">0{index + 1}</span>
                  <span>
                    <strong>{module.title}</strong>
                    <small>{module.subtitle}</small>
                  </span>
                  <Plus size={20} aria-hidden="true" />
                </summary>
                <div className="module-description">
                  <p>{module.description}</p>
                  <ul>
                    {module.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="protheus-performance">
        <div className="container">
          <p className="eyebrow">DESEMPENHO TAMBÉM É EXPERIÊNCIA</p>
          <h2>
            Rotinas mais organizadas.
            <br />
            Uma base pronta para evoluir.
          </h2>
          <p>
            Analisamos rotinas críticas e bancos de dados para identificar
            lentidões, organizar o fluxo de informações e planejar melhorias no
            ambiente.
          </p>
          <Link to="/contato" className="text-link">
            Vamos avaliar sua demanda <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <ProjectCTA />
    </div>
  );
}
