import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { CasesSucesso } from "../components/CasesSucesso";
import { ProjectCTA } from "../components/ProjectCTA";
import { useScrollReveal } from "../utils/useScrollReveal";
const process = [
  [
    "Descoberta",
    "Primeiro, o seu negócio.",
    "Ouvimos sua equipe e entendemos o desafio antes de desenhar a solução.",
  ],
  [
    "Arquitetura",
    "Uma base bem pensada.",
    "Transformamos prioridades em escopo, experiência e estrutura técnica.",
  ],
  [
    "Desenvolvimento",
    "Construir. Testar. Refinar.",
    "Design e engenharia juntos, com validação e entregas acompanhadas.",
  ],
  [
    "Evolução",
    "A entrega é só o começo.",
    "Implantamos com cuidado e planejamos os próximos passos com você.",
  ],
];
export function HomePage() {
  useScrollReveal();
  return (
    <div className="home-page">
      <Hero />
      <section className="editorial-section" id="sobre">
        <div className="container editorial-layout">
          <p className="eyebrow">A NOSSA FORMA DE PENSAR.</p>
          <div>
            <h2>
              Cada negócio é único.
              <br />
              <span>
                Seu software também
                <br className="desktop-break" /> deveria ser.
              </span>
            </h2>
            <p>
              Boa tecnologia não começa com uma lista de funcionalidades.
              <br className="desktop-break" /> Começa com um entendimento real
              de quem vai usá-la.
            </p>
          </div>
        </div>
      </section>
      <Services />
      <CasesSucesso />
      <section className="section process-section" id="processo">
        <div className="container">
          <div className="section-top">
            <div>
              <p className="eyebrow">COMO CONSTRUÍMOS</p>
              <h2 className="section-title">
                Clareza em cada passo.
                <br />
                Cuidado em cada detalhe.
              </h2>
            </div>
            <Link className="text-link" to="/contato">
              Vamos começar? <ArrowUpRight size={16} />
            </Link>
          </div>
          <ol className="process-track">
            {process.map(([title, subtitle, text], i) => (
              <li key={title}>
                <div className="process-marker">
                  <span>0{i + 1}</span>
                  <i />
                </div>
                <h3>{title}</h3>
                <strong>{subtitle}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="faq-section">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">ANTES DO PRIMEIRO PASSO</p>
            <h2>É bom saber.</h2>
          </div>
          <div>
            {[
              [
                "Como definimos o prazo do projeto?",
                "Depois de entender o escopo, as integrações e as prioridades, planejamos as etapas e combinamos o cronograma com você.",
              ],
              [
                "Vocês trabalham com sistemas que já existem?",
                "Sim. Desenvolvemos integrações, rotinas e interfaces para sistemas existentes, incluindo o ERP TOTVS Protheus.",
              ],
              [
                "E se o projeto envolver hardware?",
                "Também atuamos com sistemas embarcados, conectividade e dimensionamento, montagem e manutenção de servidores.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ProjectCTA />
    </div>
  );
}
