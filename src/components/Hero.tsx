import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SolutionPreview } from "./SolutionPreview";
import "../styles/home-intro.css";

export function Hero() {
  return (
    <section className="home-intro" id="inicio" aria-labelledby="hero-title">
      <div className="container">
        <div className="home-intro-copy">
          <h1 id="hero-title">
            <span>Bem-vindo à</span>
            <img
              className="home-intro-wordmark"
              src="/brand/wordmark-graphite.svg"
              width="997"
              height="176"
              alt="KINGSLITYC"
            />
          </h1>
          <p>
            Criamos sistemas web e mobile e integramos o TOTVS Protheus aos
            processos da sua empresa.
          </p>
          <div className="home-intro-actions">
            <Link to="/contato" className="btn btn-dark">
              Iniciar um projeto <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a href="#solucoes" className="btn home-intro-secondary">
              Explorar soluções <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <SolutionPreview />
    </section>
  );
}
