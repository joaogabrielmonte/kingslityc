import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export function ProjectCTA() {
  return (
    <section className="project-cta dark-section">
      <div className="container cta-content">
        <img
          className="cta-symbol"
          src="/brand/symbol.svg"
          width="44"
          height="56"
          alt=""
        />
        <p className="eyebrow">O PRÓXIMO PASSO É SEU.</p>
        <h2>
          Vamos construir
          <br />o que vem a seguir.
        </h2>
        <p>
          Uma boa conversa pode ser o começo
          <br className="desktop-break" /> de uma grande transformação.
        </p>
        <Link to="/contato" className="btn btn-primary">
          Iniciar um projeto <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
