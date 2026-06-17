"use client";

import SectionHeader from "./SectionHeader";

const items = [
  {
    period: "Ago 2021 · ~6 meses",
    title: "Desenvolvedor Mobile & Backend",
    company: "Controle da Mão",
    desc: "App de gestão para restaurantes com integração iFood e maquininhas de pagamento. Responsável pelo aplicativo Android nativo e pelo app Vina em Ionic. Backend em Java 8.",
    tags: ["Java 8", "Android Nativo", "Ionic", "iFood API"],
  },
  {
    period: "2022 · ~6 meses",
    title: "Dev Mobile — Projeto Coletor",
    company: "Projeto interno",
    desc: "Migração de coletores portáteis legados para Android nativo. App offline-first para contagem de produtos em notas fiscais, com sincronização ao reconectar. Responsável pela frente do projeto, do design ao desenvolvimento.",
    tags: ["Android Nativo", "Offline-first", "Sincronização", "REST APIs"],
  },
  {
    period: "2022 – Jun 2026",
    title: "Desenvolvedor Full Stack",
    company: "Grupo Tracker — Rastreamento Veicular",
    descHtml: `<strong>Scott 1.0 → 2.0:</strong> Migração de Java 1.6 + JSF + JBoss para Java 17 + Spring Boot + Angular 17. Relatórios, reestruturação sistêmica e suporte a múltiplos equipamentos por OS.<br/><br/><strong>App Mobile:</strong> Android nativo migrado para offline-first com sincronização. Testes de equipamentos RF em bytes.<br/><br/><strong>Microserviços:</strong> Arquitetura para finalização de ordens de serviço. Docker + servidores Linux físicos.<br/><br/><strong>Integrações:</strong> APIs para seguradoras, WhatsApp, agenda virtual em React, trilogia comercial com e-mails.<br/><br/><strong>Outras:</strong> SVN → Git, bugs críticos em produção, Jasper Reports, PDFBox, Excel (Java), JPA + SQL nativo.`,
    tags: ["Java 17/21","Spring Boot","Angular 17","React","Android","PHP 7/8","TypeScript","Docker","Oracle","PostgreSQL","Microserviços","Linux","JSF/JBoss","JPA","Jasper Reports","PDFBox","ESB"],
  },
];

export default function Experience() {
  return (
    <div
      id="experiencia"
      style={{ position: "relative", zIndex: 1, padding: "5rem 2rem", maxWidth: "1000px", margin: "0 auto" }}
    >
      <SectionHeader title="Experiência profissional" />

      <div className="timeline" style={{ display: "flex", flexDirection: "column", position: "relative" }}>
        {/* Vertical line */}
        <div
          className="timeline-line"
          style={{
            position: "absolute",
            left: "8px",
            top: "8px",
            bottom: "8px",
            width: "2px",
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />

        {items.map((item, i) => (
          <div
            key={i}
            className="tl-item reveal"
            style={{ padding: "0 0 2.5rem 2.5rem", position: "relative" }}
          >
            {/* Dot */}
            <div
              style={{
                position: "absolute",
                left: "2px",
                top: "6px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "var(--accent)",
                border: "3px solid var(--bg)",
                boxShadow: "0 0 10px var(--accent)",
                zIndex: 1,
                transition: "transform .25s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1.4)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "")}
            />

            <div style={{ fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".05em", marginBottom: ".3rem", textTransform: "uppercase" }}>
              {item.period}
            </div>
            <div style={{ fontWeight: 800, fontSize: "1.05rem", marginBottom: ".15rem" }}>{item.title}</div>
            <div style={{ color: "var(--accent2)", fontSize: ".85rem", marginBottom: ".6rem" }}>{item.company}</div>

            {item.descHtml ? (
              <div
                style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.75, marginBottom: ".8rem" }}
                dangerouslySetInnerHTML={{ __html: item.descHtml }}
              />
            ) : (
              <p style={{ color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.75, marginBottom: ".8rem" }}>
                {item.desc}
              </p>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem", marginTop: ".8rem" }}>
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: ".68rem",
                    padding: ".18rem .55rem",
                    borderRadius: "999px",
                    background: "#f9731615",
                    color: "#fdba74",
                    border: "1px solid #f9731630",
                    transition: "background .2s, transform .2s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "#f9731630";
                    el.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = "#f9731615";
                    el.style.transform = "";
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
