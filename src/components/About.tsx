import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <div
      id="sobre"
      style={{ position: "relative", zIndex: 1, padding: "5rem 2rem", maxWidth: "1000px", margin: "0 auto" }}
    >
      <SectionHeader title="O trabalho" />

      <div
        className="about-grid reveal"
        style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "3rem", alignItems: "center" }}
      >
        {/* Avatar */}
        <div className="avatar-wrap" style={{ position: "relative", width: "fit-content", margin: "0 auto" }}>
          <div
            className="animate-avatar-float"
            style={{
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background: "var(--bg3)",
              position: "relative",
              zIndex: 1,
              boxShadow: "0 0 0 3px var(--accent), 0 0 40px #f9731630",
              overflow: "hidden",
            }}
          >
            <img
              src="/avatar.png"
              alt="Carlosho"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
            />
          </div>
          <div
            className="animate-spin-slow"
            style={{ position: "absolute", inset: "-12px", borderRadius: "50%", border: "1px dashed #f9731444" }}
          />
        </div>

        {/* Text */}
        <div style={{ color: "var(--muted)", lineHeight: 1.85 }}>
          <p style={{ marginBottom: "1rem", fontSize: ".95rem" }}>
            Sistemas que ficam de pé quando vão pra produção. Backend Java, mobile offline-first, migrações de stack inteiras — a diferença entre funcionar no demo e{" "}
            <strong style={{ color: "var(--text)" }}>funcionar no mercado</strong>. Cinco anos sem rede de proteção.
          </p>
          <p style={{ marginBottom: "1rem", fontSize: ".95rem" }}>
            Trabalhei com stacks que vão de{" "}
            <strong style={{ color: "var(--text)" }}>Java 1.6 a Java 21</strong>, passando por Spring Boot, Android nativo, React, Angular e muito mais — sempre buscando equilíbrio entre robustez técnica e boa experiência de usuário.
          </p>
          <p style={{ marginBottom: "1rem", fontSize: ".95rem" }}>
            Formado em <strong style={{ color: "var(--text)" }}>Sistemas para Internet</strong>, com pós-graduação no IFPR. Baseado em{" "}
            <strong style={{ color: "var(--text)" }}>Paranavaí, PR</strong> 📍 — disponível para trabalho remoto.
          </p>
        </div>
      </div>
    </div>
  );
}
