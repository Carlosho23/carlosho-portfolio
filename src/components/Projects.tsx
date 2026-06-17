import SectionHeader from "./SectionHeader";

// ————————————————————————————————————————————
// Vag — Telemetria
// ————————————————————————————————————————————
const stackDetail = [
  { label: "Backend", value: "Java 25 · Spring Boot 4.1 · WebFlux" },
  { label: "IA", value: "LangChain4j · GPT-4o" },
  { label: "Streaming", value: "Kafka · WebSocket" },
  { label: "Banco", value: "PostgreSQL 16 · InfluxDB · Redis" },
  { label: "Frontend", value: "Next.js 15 · ECharts" },
  { label: "Infra", value: "Docker · Kubernetes" },
];

const vagTags = [
  "Java 25", "Spring Boot 4.1", "WebFlux", "LangChain4j", "GPT-4o",
  "Kafka", "Next.js 15", "InfluxDB", "Redis", "Kubernetes", "VW MQB",
];

// ————————————————————————————————————————————
// Site Institucional (NDA)
// ————————————————————————————————————————————
const ndaStackDetail = [
  { label: "Performance", value: "Core Web Vitals 95+ · Lighthouse 98" },
  { label: "SEO", value: "Schema markup · Open Graph · sitemap.xml" },
  { label: "Entregáveis", value: "Design system · 8 páginas · formulário validado" },
  { label: "Hospedagem", value: "Vercel · deploy automatizado via GitHub" },
];

// ————————————————————————————————————————————
// EAD — Microsserviços
// ————————————————————————————————————————————
const eadStackDetail = [
  { label: "Arquitetura", value: "Hexagonal · API Composer · DDD" },
  { label: "Mensageria", value: "RabbitMQ · Kafka · Event-driven" },
  { label: "Auth", value: "JWT · Spring Security" },
  { label: "Cloud", value: "Spring Cloud · Config · Eureka" },
  { label: "Resiliência", value: "Resilience4j · Circuit Breaker" },
  { label: "Observ.", value: "Elastic Stack · ELK" },
];

const eadTags = [
  "Java 21", "Spring Cloud", "RabbitMQ", "Kafka",
  "JWT", "Resilience4j", "Hexagonal", "API Gateway", "Docker", "AWS",
];

// ————————————————————————————————————————————
// Shared
// ————————————————————————————————————————————
function Tag({ label }: { label: string }) {
  return (
    <span
      style={{
        fontSize: ".66rem",
        padding: ".16rem .52rem",
        borderRadius: "999px",
        background: "#f9731615",
        color: "#fdba74",
        border: "1px solid #f9731630",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

// ————————————————————————————————————————————
// Vag pipeline SVG
// ————————————————————————————————————————————
function PipelineSvg() {
  return (
    <svg
      viewBox="0 0 460 180"
      className="pipeline-svg"
      role="img"
      aria-label="Arquitetura: OBD2 → Spring WebFlux → Kafka + IA → ECharts Dashboard"
    >
      <defs>
        <marker
          id="arrowhead"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f97316" />
        </marker>
      </defs>

      {/* Node 1 — VW / OBD2 */}
      <rect x="4" y="60" width="92" height="60" rx="8" fill="#161412" stroke="#ffffff12" strokeWidth="1" />
      <text x="50" y="87" textAnchor="middle" fill="#f1f0ee" fontSize="11" fontWeight="700">VW / OBD2</text>
      <text x="50" y="102" textAnchor="middle" fill="#a8a29e" fontSize="9">Sensor veicular</text>

      {/* Edge 1 */}
      <line x1="98" y1="90" x2="120" y2="90" stroke="#f97316" strokeWidth="1.5" markerEnd="url(#arrowhead)" className="pipe-edge" />

      {/* Node 2 — Spring WebFlux */}
      <rect x="122" y="50" width="92" height="80" rx="8" fill="#161412" stroke="#f9731633" strokeWidth="1" />
      <text x="168" y="83" textAnchor="middle" fill="#f1f0ee" fontSize="11" fontWeight="700">Spring</text>
      <text x="168" y="96" textAnchor="middle" fill="#f97316" fontSize="11" fontWeight="700">WebFlux</text>
      <text x="168" y="112" textAnchor="middle" fill="#a8a29e" fontSize="9">Java 25</text>

      {/* Edge 2 */}
      <line x1="216" y1="90" x2="238" y2="90" stroke="#f97316" strokeWidth="1.5" markerEnd="url(#arrowhead)" className="pipe-edge" />

      {/* Node 3 — Kafka + AI */}
      <rect x="240" y="60" width="92" height="60" rx="8" fill="#161412" stroke="#ffffff12" strokeWidth="1" />
      <text x="286" y="85" textAnchor="middle" fill="#f1f0ee" fontSize="11" fontWeight="700">Kafka</text>
      <text x="286" y="98" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="600">+ LangChain4j</text>
      <text x="286" y="111" textAnchor="middle" fill="#a8a29e" fontSize="9">IA · Streaming</text>

      {/* Edge 3 */}
      <line x1="334" y1="90" x2="356" y2="90" stroke="#f97316" strokeWidth="1.5" markerEnd="url(#arrowhead)" className="pipe-edge" />

      {/* Node 4 — Dashboard */}
      <rect x="358" y="50" width="98" height="80" rx="8" fill="#161412" stroke="#f9731633" strokeWidth="1" />
      <text x="407" y="83" textAnchor="middle" fill="#f1f0ee" fontSize="11" fontWeight="700">ECharts</text>
      <text x="407" y="96" textAnchor="middle" fill="#f97316" fontSize="11" fontWeight="700">Dashboard</text>
      <text x="407" y="112" textAnchor="middle" fill="#a8a29e" fontSize="9">Next.js 15</text>

      {/* Floor label */}
      <text x="230" y="162" textAnchor="middle" fill="#ffffff22" fontSize="8" letterSpacing="0.1em">
        ARQUITETURA DO SISTEMA
      </text>
    </svg>
  );
}

// ————————————————————————————————————————————
// EAD microservices topology SVG
// ————————————————————————————————————————————
function MicroservicesSvg() {
  return (
    <svg
      viewBox="0 0 460 200"
      className="pipeline-svg"
      role="img"
      aria-label="Arquitetura: API Gateway central conectando AuthUser, Curso, Notificação e Pagamento via RabbitMQ/Kafka event bus"
    >
      <defs>
        <marker id="arr-ms" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f97316" />
        </marker>
      </defs>

      {/* Async bus — vertical connectors from top services down through bottom services to bus */}
      <line x1="75" y1="56" x2="75" y2="178" stroke="#fbbf24" strokeWidth="0.75" strokeDasharray="3 4" opacity="0.35" />
      <line x1="385" y1="56" x2="385" y2="178" stroke="#fbbf24" strokeWidth="0.75" strokeDasharray="3 4" opacity="0.35" />

      {/* Async event bus bar */}
      <rect x="14" y="178" width="432" height="16" rx="5" fill="#fbbf2410" stroke="#fbbf2428" strokeWidth="1" />
      <text x="230" y="189.5" textAnchor="middle" fill="#fbbf2488" fontSize="8.5" fontWeight="600" letterSpacing="0.05em">
        RabbitMQ · Kafka — event bus
      </text>

      {/* Sync arrows: Gateway → Services */}
      <line x1="190" y1="72" x2="136" y2="32" stroke="#f97316" strokeWidth="1.2" markerEnd="url(#arr-ms)" className="pipe-edge" />
      <line x1="270" y1="72" x2="324" y2="32" stroke="#f97316" strokeWidth="1.2" markerEnd="url(#arr-ms)" className="pipe-edge" />
      <line x1="190" y1="106" x2="136" y2="142" stroke="#f97316" strokeWidth="1.2" markerEnd="url(#arr-ms)" className="pipe-edge" />
      <line x1="270" y1="106" x2="324" y2="142" stroke="#f97316" strokeWidth="1.2" markerEnd="url(#arr-ms)" className="pipe-edge" />

      {/* Config Server + Service Registry pill */}
      <rect x="160" y="0" width="140" height="17" rx="5" fill="#ffffff07" stroke="#ffffff10" strokeWidth="1" />
      <text x="230" y="11.5" textAnchor="middle" fill="#a8a29e" fontSize="7.5" fontWeight="600">Config Server · Service Registry</text>
      <line x1="230" y1="17" x2="230" y2="64" stroke="#ffffff15" strokeWidth="1" strokeDasharray="3 4" />

      {/* AuthUser — top-left */}
      <rect x="14" y="6" width="122" height="50" rx="8" fill="#161412" stroke="#ffffff12" strokeWidth="1" />
      <text x="75" y="26" textAnchor="middle" fill="#f1f0ee" fontSize="10" fontWeight="700">AuthUser</text>
      <text x="75" y="38" textAnchor="middle" fill="#a8a29e" fontSize="8.5">JWT · Hexagonal</text>
      <text x="75" y="50" textAnchor="middle" fill="#a8a29e" fontSize="8">Auth & Autorização</text>

      {/* Curso — top-right (core domain, slight accent) */}
      <rect x="324" y="6" width="122" height="50" rx="8" fill="#161412" stroke="#f9731625" strokeWidth="1" />
      <text x="385" y="26" textAnchor="middle" fill="#f1f0ee" fontSize="10" fontWeight="700">Curso Service</text>
      <text x="385" y="38" textAnchor="middle" fill="#f97316" fontSize="8.5" fontWeight="600">API Composer</text>
      <text x="385" y="50" textAnchor="middle" fill="#a8a29e" fontSize="8">Core Domain</text>

      {/* API Gateway — center (entry point, accent) */}
      <rect x="174" y="64" width="112" height="50" rx="8" fill="#161412" stroke="#f9731633" strokeWidth="1.5" />
      <text x="230" y="84" textAnchor="middle" fill="#f1f0ee" fontSize="11" fontWeight="700">API Gateway</text>
      <text x="230" y="97" textAnchor="middle" fill="#f97316" fontSize="9" fontWeight="600">Spring Cloud</text>
      <text x="230" y="108" textAnchor="middle" fill="#a8a29e" fontSize="8">Rate Limiting · JWT</text>

      {/* Notificação — bottom-left */}
      <rect x="14" y="128" width="122" height="44" rx="8" fill="#161412" stroke="#ffffff12" strokeWidth="1" />
      <text x="75" y="148" textAnchor="middle" fill="#f1f0ee" fontSize="10" fontWeight="700">Notificação</text>
      <text x="75" y="162" textAnchor="middle" fill="#a8a29e" fontSize="8.5">Event Consumer</text>

      {/* Pagamento — bottom-right */}
      <rect x="324" y="128" width="122" height="44" rx="8" fill="#161412" stroke="#ffffff12" strokeWidth="1" />
      <text x="385" y="148" textAnchor="middle" fill="#f1f0ee" fontSize="10" fontWeight="700">Pagamento</text>
      <text x="385" y="162" textAnchor="middle" fill="#a8a29e" fontSize="8.5">Circuit Breaker</text>

      {/* Floor label */}
      <text x="230" y="200" textAnchor="middle" fill="#ffffff1a" fontSize="7.5" letterSpacing="0.1em">
        ARQUITETURA DE MICROSSERVIÇOS
      </text>
    </svg>
  );
}

// ————————————————————————————————————————————
// Projects section
// ————————————————————————————————————————————
export default function Projects() {
  return (
    <div
      id="projetos"
      style={{ position: "relative", zIndex: 1, padding: "5rem 2rem", maxWidth: "1000px", margin: "0 auto" }}
    >
      <SectionHeader title="Projetos em destaque" />

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

        {/* — Projeto Institucional (NDA) —————————————————————— */}
        <article className="proj-row reveal">

          {/* Evidence zone: NDA credential panel */}
          <div className="proj-evidence">
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "radial-gradient(circle, #ffffff07 1.5px, transparent 1.5px)",
                backgroundSize: "18px 18px",
                pointerEvents: "none",
              }}
            />
            <div className="nda-sector">SAÚDE</div>
            <div className="nda-center">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" stroke="#f97316" strokeWidth="1.5" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="12" cy="16.5" r="1.5" fill="#f97316" />
              </svg>
              <p style={{ fontSize: ".78rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
                Acordo de confidencialidade
              </p>
              <p style={{ fontSize: ".72rem", color: "var(--muted)", margin: 0, lineHeight: 1.5 }}>
                Capturas disponíveis em entrevista
              </p>
            </div>
          </div>

          {/* Metadata */}
          <div className="proj-meta">
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", flexWrap: "wrap", marginBottom: ".5rem" }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", lineHeight: 1.3, margin: 0 }}>
                Site Institucional
              </h3>
              <span
                style={{
                  fontSize: ".65rem",
                  padding: ".12rem .52rem",
                  borderRadius: "999px",
                  background: "#22c55e18",
                  color: "#86efac",
                  border: "1px solid #22c55e33",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                ✓ Entregue
              </span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: ".85rem", lineHeight: 1.65, margin: "0 0 .75rem" }}>
              Website institucional para clínica de saúde — do wireframe ao deploy. Design system proprietário, formulário de contato com validação e SEO técnico otimizado.
            </p>
            <div style={{ marginBottom: ".75rem" }}>
              <div
                style={{
                  fontSize: ".68rem",
                  color: "var(--accent2)",
                  fontWeight: 700,
                  letterSpacing: ".06em",
                  marginBottom: ".45rem",
                }}
              >
                STACK TÉCNICO
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".25rem", fontSize: ".78rem", color: "var(--muted)" }}>
                {ndaStackDetail.map(({ label, value }) => (
                  <div key={label}>
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>{label}:</span>{" "}
                    {value}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".32rem", marginTop: "auto" }}>
              {["Next.js", "Tailwind CSS", "TypeScript"].map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        </article>

        {/* — Vag — Telemetria Automotiva ————————————————————— */}
        <article className="proj-row reveal">

          <div className="proj-evidence" style={{ background: "#0d0d0d", padding: "1.25rem 1.5rem" }}>
            <div className="pipeline-desktop">
              <PipelineSvg />
            </div>
            <div className="pipeline-mobile">
              <div
                style={{
                  fontSize: ".72rem",
                  color: "var(--muted)",
                  letterSpacing: ".04em",
                  display: "flex",
                  alignItems: "center",
                  gap: ".4rem",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {["OBD2", "WebFlux", "Kafka + IA", "Dashboard"].map((node, i, arr) => (
                  <span key={node} style={{ display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>{node}</span>
                    {i < arr.length - 1 && <span style={{ color: "var(--accent)" }}>→</span>}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: ".68rem", color: "var(--muted)", margin: 0 }}>
                Java 25 · Spring WebFlux · Kafka · LangChain4j · Next.js 15
              </p>
            </div>
          </div>

          <div className="proj-meta">
            <div style={{ display: "flex", alignItems: "flex-start", gap: ".6rem", flexWrap: "wrap", marginBottom: ".5rem" }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", lineHeight: 1.3, margin: 0, flex: 1, minWidth: "120px" }}>
                Vag — Telemetria Automotiva com IA
              </h3>
              <span
                style={{
                  fontSize: ".65rem",
                  padding: ".12rem .52rem",
                  borderRadius: "999px",
                  background: "#f9731618",
                  color: "#fdba74",
                  border: "1px solid #f9731633",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                Em desenvolvimento
              </span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: ".85rem", lineHeight: 1.65, margin: "0 0 .75rem" }}>
              Telemetria automotiva com IA generativa para a linha VW/MQB — diagnóstico avançado, desbloqueio de funções e integração com OBDeleven, VCDS e ODIS.
            </p>
            <div style={{ marginBottom: ".75rem" }}>
              <div
                style={{
                  fontSize: ".68rem",
                  color: "var(--accent2)",
                  fontWeight: 700,
                  letterSpacing: ".06em",
                  marginBottom: ".45rem",
                }}
              >
                STACK TÉCNICO
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".25rem", fontSize: ".78rem", color: "var(--muted)" }}>
                {stackDetail.map(({ label, value }) => (
                  <div key={label}>
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>{label}:</span>{" "}
                    {value}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".3rem", marginTop: "auto" }}>
              {vagTags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        </article>

        {/* — EAD — Plataforma de Gerenciamento de Cursos ——————— */}
        <article className="proj-row reveal">

          <div className="proj-evidence" style={{ background: "#0d0d0d", padding: "1.25rem 1.5rem" }}>
            <div className="pipeline-desktop">
              <MicroservicesSvg />
            </div>
            <div className="pipeline-mobile">
              <div
                style={{
                  fontSize: ".72rem",
                  color: "var(--muted)",
                  letterSpacing: ".04em",
                  display: "flex",
                  alignItems: "center",
                  gap: ".4rem",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {["AuthUser", "Curso", "Notif", "Pagamento"].map((node, i, arr) => (
                  <span key={node} style={{ display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>{node}</span>
                    {i < arr.length - 1 && <span style={{ color: "var(--accent)", fontSize: ".8rem" }}>↕</span>}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: ".68rem", color: "var(--muted)", margin: 0 }}>
                Java 21 · Spring Cloud · RabbitMQ · Kafka · JWT
              </p>
            </div>
          </div>

          <div className="proj-meta">
            <div style={{ display: "flex", alignItems: "flex-start", gap: ".6rem", flexWrap: "wrap", marginBottom: ".5rem" }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", lineHeight: 1.3, margin: 0, flex: 1, minWidth: "120px" }}>
                EAD — Plataforma de Gerenciamento de Cursos
              </h3>
              <span
                style={{
                  fontSize: ".65rem",
                  padding: ".12rem .52rem",
                  borderRadius: "999px",
                  background: "#22c55e18",
                  color: "#86efac",
                  border: "1px solid #22c55e33",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                Open Source
              </span>
            </div>

            <p style={{ color: "var(--muted)", fontSize: ".85rem", lineHeight: 1.65, margin: "0 0 .75rem" }}>
              Plataforma EAD em microsserviços — cada serviço falha e se recupera de forma independente. Hexagonal, event-driven, com Circuit Breaker e Spring Cloud orquestrando discovery e configuração centralizada.
            </p>

            <div style={{ marginBottom: ".75rem" }}>
              <div
                style={{
                  fontSize: ".68rem",
                  color: "var(--accent2)",
                  fontWeight: 700,
                  letterSpacing: ".06em",
                  marginBottom: ".45rem",
                }}
              >
                STACK TÉCNICO
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: ".25rem", fontSize: ".78rem", color: "var(--muted)" }}>
                {eadStackDetail.map(({ label, value }) => (
                  <div key={label}>
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>{label}:</span>{" "}
                    {value}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: ".3rem" }}>
              {eadTags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>

            <a
              href="https://github.com/Carlosho23"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ fontSize: ".8rem", padding: ".5rem 1.1rem", marginTop: ".9rem", alignSelf: "flex-start", display: "inline-block" }}
            >
              Ver no GitHub →
            </a>
          </div>
        </article>

      </div>
    </div>
  );
}
