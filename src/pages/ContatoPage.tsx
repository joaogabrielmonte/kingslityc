import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Loader2,
  RotateCcw,
} from "lucide-react";
import "../styles/contact.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  serviceType: "software",
  message: "",
};

const solutions = [
  ["software", "Software sob medida"],
  ["multitenant", "Plataforma SaaS / Multi-tenant"],
  ["eventos", "Convites e check-in de eventos"],
  ["erp", "ERP sob medida"],
  ["hardware", "Hardware e sistemas embarcados"],
  ["protheus", "Integrações e TOTVS Protheus"],
];

type SubmissionState = "idle" | "sending" | "sent" | "registered" | "error";

export function ContatoPage() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState<SubmissionState>("idle");
  const resultRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status === "sent" || status === "registered")
      resultRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Contact request failed");
      const result = await response.json();
      if (result.success !== true)
        throw new Error("Contact request was not confirmed");
      setStatus(result.emailSent === false ? "registered" : "sent");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setFormData(initialForm);
    setStatus("idle");
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  const completed = status === "sent" || status === "registered";

  return (
    <div className="contact-page page-transition">
      <section className="contact-main" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div className="contact-intro">
            <span className="eyebrow">O PRÓXIMO PASSO COMEÇA AQUI</span>
            <h1 id="contact-title">
              Uma boa ideia.
              <br />
              Uma boa
              <br />
              conversa<span>.</span>
            </h1>
            <p>
              Conte o que você tem em mente.
              <br className="contact-desktop-break" /> Vamos encontrar um
              caminho juntos.
            </p>
          </div>

          <div className="contact-form-wrap">
            {completed ? (
              <div
                className="contact-result"
                ref={resultRef}
                tabIndex={-1}
                role="status"
              >
                <span className="contact-result-mark" aria-hidden="true">
                  <Check size={28} strokeWidth={1.7} />
                </span>
                <span className="contact-small-label">
                  PRIMEIRO PASSO, DADO.
                </span>
                <h2>
                  {status === "registered"
                    ? "Sua solicitação foi registrada."
                    : "Vamos continuar essa conversa."}
                </h2>
                <p>
                  {status === "registered"
                    ? "Não foi possível confirmar o envio por e-mail. Para garantir que a conversa continue, escreva diretamente para a nossa equipe."
                    : "Recebemos sua mensagem. Nossa equipe entrará em contato pelo e-mail informado para entender os próximos passos."}
                </p>
                <a
                  className="contact-result-email"
                  href="mailto:contato@kingslityc.com.br"
                >
                  contato@kingslityc.com.br <ArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  className="contact-reset"
                  onClick={resetForm}
                >
                  <RotateCcw size={15} /> Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
                aria-busy={status === "sending"}
              >
                <div className="contact-form-heading">
                  <span className="contact-small-label">
                    SOBRE O SEU PROJETO
                  </span>
                  <h2>O que vamos construir?</h2>
                  <p>Não precisa ter tudo definido. Comece pelo seu desafio.</p>
                </div>
                <fieldset disabled={status === "sending"}>
                  <legend className="contact-sr-only">
                    Informações de contato e detalhes do projeto
                  </legend>
                  <div className="contact-field-row">
                    <div className="contact-field">
                      <label htmlFor="contact-name">
                        Seu nome <span aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={120}
                        value={formData.name}
                        onChange={(event) =>
                          setFormData({ ...formData, name: event.target.value })
                        }
                        placeholder="Como podemos chamar você?"
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="contact-email">
                        E-mail <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={formData.email}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            email: event.target.value,
                          })
                        }
                        placeholder="voce@empresa.com"
                      />
                    </div>
                  </div>
                  <div className="contact-field-row">
                    <div className="contact-field">
                      <label htmlFor="contact-company">
                        Empresa{" "}
                        <span className="contact-optional">opcional</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        maxLength={160}
                        value={formData.company}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            company: event.target.value,
                          })
                        }
                        placeholder="Nome da sua empresa"
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="contact-phone">
                        Telefone{" "}
                        <span className="contact-optional">opcional</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                        value={formData.phone}
                        onChange={(event) =>
                          setFormData({
                            ...formData,
                            phone: event.target.value,
                          })
                        }
                        placeholder="DDD + número"
                      />
                    </div>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-serviceType">
                      Qual solução você procura?
                    </label>
                    <select
                      id="contact-serviceType"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          serviceType: event.target.value,
                        })
                      }
                    >
                      {solutions.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-message">
                      Conte um pouco da sua ideia{" "}
                      <span className="contact-optional">opcional</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      maxLength={5000}
                      value={formData.message}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          message: event.target.value,
                        })
                      }
                      placeholder="O que você quer criar, conectar ou melhorar?"
                    />
                  </div>
                </fieldset>
                {status === "error" && (
                  <div className="contact-error" role="alert">
                    <strong>Não foi possível enviar.</strong>
                    <p>
                      Seus dados continuam aqui. Tente novamente ou escreva para{" "}
                      <a href="mailto:contato@kingslityc.com.br">
                        contato@kingslityc.com.br
                      </a>
                      .
                    </p>
                  </div>
                )}
                <div className="contact-submit-row">
                  <p>
                    <span aria-hidden="true">*</span> Campos obrigatórios.
                    <br />
                    Usaremos seus dados para responder a esta conversa.
                  </p>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        Enviando{" "}
                        <Loader2 className="contact-spinner" size={17} />
                      </>
                    ) : (
                      <>
                        Iniciar conversa <ArrowRight size={17} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside
            className="contact-details"
            aria-label="Outras formas de conversar"
          >
            <div className="contact-email-block">
              <span className="contact-small-label">
                PREFERE ESCREVER DIRETAMENTE?
              </span>
              <a href="mailto:contato@kingslityc.com.br">
                contato@kingslityc.com.br <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="contact-location">
              <span>Recife, PE</span>
              <p>
                Conversas próximas.
                <br />
                Conexões sem distância.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
