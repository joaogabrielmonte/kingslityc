import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" aria-label="KINGSLITYC — início">
              <Logo />
            </Link>
            <p>
              Boas ideias merecem
              <br />
              tecnologia à altura.
            </p>
            <span>Recife, PE · Brasil</span>
          </div>
          <nav className="footer-navigation" aria-label="Soluções no rodapé">
            <h2>Soluções</h2>
            <Link to="/sistemas">Software sob medida</Link>
            <Link to="/protheus">Integrações & Protheus</Link>
            <Link to="/hardware">Hardware & embarcados</Link>
          </nav>
          <nav className="footer-navigation" aria-label="Explore a KINGSLITYC">
            <h2>Explore</h2>
            <Link to="/#projetos">Projetos</Link>
            <Link to="/#processo">Como construímos</Link>
            <Link to="/contato">Converse com a gente</Link>
          </nav>
          <div className="footer-conversation">
            <h2>
              Uma boa conversa.
              <br />
              Muitas possibilidades.
            </h2>
            <a href="mailto:contato@kingslityc.com.br">
              contato@kingslityc.com.br{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} KINGSLITYC. Todos os direitos
            reservados.
          </span>
          <span>Feito com propósito. Pensado para evoluir.</span>
        </div>
      </div>
    </footer>
  );
}
