import React, { useLayoutEffect, useRef } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { SistemasPage } from "./pages/SistemasPage";
import { ProtheusPage } from "./pages/ProtheusPage";
import { HardwarePage } from "./pages/HardwarePage";
import { ContatoPage } from "./pages/ContatoPage";
import "./styles/theme.css";
import "./styles/navigation.css";

const SITE_URL = "https://kingslityc.com.br";
const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "KINGSLITYC | Software sob medida. Possibilidades sem limites.",
    description:
      "Software, plataformas e integrações criados para a realidade do seu negócio. Conheça as soluções digitais sob medida da KINGSLITYC.",
  },
  "/sistemas": {
    title: "Sistemas sob medida | KINGSLITYC",
    description:
      "Plataformas web, sistemas de gestão, aplicações e APIs desenvolvidos para os processos da sua empresa.",
  },
  "/protheus": {
    title: "Integrações e desenvolvimento TOTVS Protheus | KINGSLITYC",
    description:
      "Customizações, rotinas AdvPL e TL++, APIs e integrações para conectar o TOTVS Protheus à sua operação.",
  },
  "/hardware": {
    title: "Hardware, sistemas embarcados e IoT | KINGSLITYC",
    description:
      "Engenharia física e digital: projetos embarcados, sensores, servidores e manutenção de hardware.",
  },
  "/contato": {
    title: "Vamos construir seu próximo projeto | KINGSLITYC",
    description:
      "Converse com a KINGSLITYC sobre software sob medida, integrações, plataformas e hardware para sua empresa.",
  },
};

function setMeta(
  selector: string,
  attribute: "name" | "property",
  name: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.append(element);
  }
  element.content = content;
}

function RouteExperience() {
  const { pathname, hash, key } = useLocation();
  const previousLocation = useRef({ pathname, key });

  useLayoutEffect(() => {
    const meta = PAGE_META[pathname] || {
      title: "Página não encontrada | KINGSLITYC",
      description:
        "Explore as soluções digitais da KINGSLITYC ou entre em contato com nossa equipe.",
    };
    const url = SITE_URL + pathname;
    document.title = meta.title;
    setMeta('meta[name="title"]', "name", "title", meta.title);
    setMeta(
      'meta[name="description"]',
      "name",
      "description",
      meta.description,
    );
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      meta.description,
    );
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta(
      'meta[property="twitter:title"]',
      "property",
      "twitter:title",
      meta.title,
    );
    setMeta(
      'meta[property="twitter:description"]',
      "property",
      "twitter:description",
      meta.description,
    );

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = url;

    const previous = previousLocation.current;
    previousLocation.current = { pathname, key };
    let frame = 0;
    if (hash) {
      frame = requestAnimationFrame(() => {
        let anchor = hash.slice(1);
        try {
          anchor = decodeURIComponent(anchor);
        } catch {
          /* Keep malformed hashes harmless. */
        }
        const target = document.getElementById(anchor);
        if (target) {
          if (target.tabIndex < 0 && !target.hasAttribute("tabindex"))
            target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView({
            behavior: previous.pathname === pathname && previous.key !== key
              ? "auto"
              : "instant",
            block: "start",
          });
        } else {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      });
    } else if (previous.key !== key) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      if (previous.pathname !== pathname)
        document.getElementById("conteudo")?.focus({ preventScroll: true });
    }
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}

function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <p className="eyebrow">404 · PÁGINA NÃO ENCONTRADA</p>
        <h1 className="display-title">
          Vamos encontrar
          <br />
          outro caminho.
        </h1>
        <p className="lead">
          Esta página não está disponível. Nossas soluções continuam por aqui.
        </p>
        <Link to="/" className="btn btn-primary">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}

function PageRoutes() {
  const { pathname, hash } = useLocation();

  return (
    <div
      className="route-view"
      key={pathname}
      data-anchor={hash ? "" : undefined}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sistemas" element={<SistemasPage />} />
        <Route path="/protheus" element={<ProtheusPage />} />
        <Route path="/hardware" element={<HardwarePage />} />
        <Route path="/contato" element={<ContatoPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <div className="site-shell">
        <RouteExperience />
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="conteudo" tabIndex={-1}>
          <PageRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
