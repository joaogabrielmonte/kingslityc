import React, { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  Boxes,
  Check,
  CircuitBoard,
  Layers3,
  LayoutGrid,
  Radio,
  RefreshCw,
} from "lucide-react";

const solutions = [
  {
    id: "sistemas",
    label: "Sistemas",
    icon: LayoutGrid,
    title: "Ordens de serviço",
    description: "Acompanhe o trabalho do chamado à conclusão.",
    records: [
      { name: "Configuração de acesso", category: "Suporte", phase: 2 },
      { name: "Revisão de equipamento", category: "Manutenção", phase: 1 },
      { name: "Instalação em campo", category: "Operações", phase: 0 },
    ],
    focus: 1,
    detail: "Área de manutenção",
    stages: ["Recebida", "Em execução", "Concluída"],
    link: "Conhecer sistemas",
  },
  {
    id: "protheus",
    label: "Protheus",
    icon: Boxes,
    title: "Integrações com o ERP",
    description: "Veja quais dados estão prontos para seguir entre sistemas.",
    records: [
      { name: "Cadastro de produtos", category: "Estoque", phase: 2 },
      { name: "Pedidos de venda", category: "Comercial", phase: 1 },
      { name: "Posição de estoque", category: "Suprimentos", phase: 0 },
    ],
    focus: 1,
    detail: "Portal de vendas → Protheus",
    stages: ["Na fila", "Em validação", "Sincronizado"],
    link: "Conhecer Protheus",
  },
  {
    id: "hardware",
    label: "Hardware e IoT",
    icon: CircuitBoard,
    title: "Equipamentos conectados",
    description: "Acompanhe a instalação e a coleta de dados em campo.",
    records: [
      { name: "Sensor de temperatura", category: "Ambiente", phase: 2 },
      { name: "Gateway de telemetria", category: "Conectividade", phase: 1 },
      { name: "Módulo de leitura", category: "Automação", phase: 0 },
    ],
    focus: 1,
    detail: "Conectividade em campo",
    stages: ["Cadastrado", "Em teste", "Em operação"],
    link: "Conhecer Hardware e IoT",
  },
];

function SolutionSidePreviews() {
  const integration = solutions[1];
  const sensor = solutions[2].records[0];

  return (
    <div className="solution-side-previews" aria-hidden="true">
      <div className="solution-side-preview solution-side-preview-erp">
        <div className="solution-side-heading">
          <RefreshCw size={15} /> Integração ERP
        </div>
        <div className="solution-side-body">
          <strong>{integration.records[0].name}</strong>
          <div className="solution-side-status">
            <Check size={13} /> {integration.stages[2]}
          </div>
        </div>
      </div>
      <div className="solution-side-preview solution-side-preview-iot">
        <div className="solution-side-heading">
          <Radio size={15} /> Telemetria
        </div>
        <div className="solution-side-body">
          <strong>{sensor.name}</strong>
          <div className="solution-side-signal">
            <Activity size={30} />
          </div>
          <div className="solution-side-status">
            <Check size={13} /> {solutions[2].stages[sensor.phase]}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SolutionPreview() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const solution = solutions[selected];
  const record = solution.records[solution.focus];
  const DetailIcon = solution.icon;

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % solutions.length;
        break;
      case "ArrowLeft":
        next = (index + solutions.length - 1) % solutions.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = solutions.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="solution-preview">
      <SolutionSidePreviews />
      <div className="solution-window-frame">
        <div className="solution-window">
          <div className="solution-window-bar">
            <div className="solution-window-brand">
              <img src="/brand/symbol.svg" width="24" height="24" alt="" />
              <span>Ambiente de operação</span>
            </div>
            <span className="solution-window-note">
              Demonstração conceitual
            </span>
          </div>

          <div
            className="solution-tabs"
            role="tablist"
            aria-label="Áreas de atuação"
          >
            {solutions.map(({ id, label, icon: Icon }, index) => (
              <button
                key={id}
                type="button"
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                role="tab"
                id={`preview-tab-${id}`}
                aria-controls={`preview-panel-${id}`}
                aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => moveTab(event, index)}
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>

          {solutions.map(({ id }, index) => (
            <div
              key={id}
              id={`preview-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`preview-tab-${id}`}
              hidden={index !== selected}
            >
              {index === selected && (
                <div className="solution-panel">
                  <div className="solution-overview">
                    <h2>{solution.title}</h2>
                    <p>{solution.description}</p>

                    <table
                      className="solution-records"
                      aria-label={solution.title}
                    >
                      <thead>
                        <tr>
                          <th scope="col">Atividade</th>
                          <th scope="col">Etapa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {solution.records.map(({ category, name, phase }) => (
                          <tr key={name}>
                            <td>
                              <Layers3 size={16} aria-hidden="true" />
                              <span>
                                <strong>{name}</strong>
                                <small>{category}</small>
                              </span>
                            </td>
                            <td>
                              <span
                                className="solution-status"
                                data-phase={phase}
                              >
                                {solution.stages[phase]}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="solution-detail">
                    <span className="solution-detail-icon">
                      <DetailIcon
                        size={20}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    <h3>{record.name}</h3>
                    <p>{solution.detail}</p>
                    <ol className="solution-flow" aria-label="Acompanhamento">
                      {solution.stages.map((stage, position) => (
                        <li
                          key={stage}
                          data-completed={position < record.phase}
                          aria-current={
                            position === record.phase ? "step" : undefined
                          }
                        >
                          <span
                            className="solution-flow-marker"
                            aria-hidden="true"
                          >
                            {position < record.phase && <Check size={12} />}
                            {position === record.phase && (
                              <Activity size={12} />
                            )}
                          </span>
                          {stage}
                        </li>
                      ))}
                    </ol>
                    <Link
                      className="solution-detail-link"
                      to={`/${solution.id}`}
                    >
                      {solution.link}{" "}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
