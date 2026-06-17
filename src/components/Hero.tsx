export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "6rem 2rem 4rem",
        zIndex: 1,
        textAlign: "center",
      }}
    >
      {/* Status badge */}
      <div
        className="animate-fade-down"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: ".45rem",
          padding: ".35rem .9rem",
          borderRadius: "999px",
          background: "#f9731618",
          border: "1px solid #f9731644",
          fontSize: ".75rem",
          color: "#fdba74",
          letterSpacing: ".04em",
          marginBottom: "2rem",
        }}
      >
        <span
          className="animate-pulse-dot"
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "var(--accent)",
            display: "inline-block",
            flexShrink: 0,
          }}
        />
        Disponível para novos projetos
      </div>

      {/* Name */}
      <h1
        className="animate-signal-in"
        style={{
          fontSize: "clamp(3rem, 9vw, 6rem)",
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: "-0.02em",
          marginBottom: "1.4rem",
        }}
      >
        Carlosho
      </h1>

      {/* Ember signal line */}
      <div
        className="hero-signal"
        style={{
          width: "100px",
          height: "2px",
          background: "var(--accent)",
          margin: "0 auto 1.6rem",
        }}
      />

      {/* Role */}
      <p
        className="animate-fade-up"
        style={{
          fontSize: "1rem",
          color: "var(--muted)",
          fontWeight: 500,
          marginBottom: ".7rem",
          animationDelay: ".5s",
        }}
      >
        Full Stack Developer
      </p>

      {/* Copy */}
      <p
        className="animate-fade-up"
        style={{
          fontSize: ".95rem",
          color: "var(--muted)",
          lineHeight: 1.7,
          maxWidth: "460px",
          margin: "0 auto 2.5rem",
          animationDelay: ".6s",
        }}
      >
        Do banco ao browser. Do zero ao ar.
      </p>

      {/* CTAs */}
      <div
        className="animate-fade-up"
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
          animationDelay: ".75s",
        }}
      >
        <a href="#projetos" className="btn-primary">Ver projetos</a>
        <a href="#contato" className="btn-ghost">Entrar em contato</a>
        <a
          href="/cv-carlosho.pdf"
          download="CV-Carlosho.pdf"
          className="btn-ghost"
          style={{ display: "inline-flex", alignItems: "center", gap: ".5rem" }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download CV
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        className="animate-fade-up"
        style={{
          marginTop: "4rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: ".5rem",
          animationDelay: ".9s",
        }}
      >
        <span
          style={{
            fontSize: ".72rem",
            color: "var(--muted)",
            letterSpacing: ".1em",
            textTransform: "uppercase",
          }}
        >
          scroll
        </span>
        <div
          className="animate-grow-line"
          style={{
            width: "1px",
            height: "50px",
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />
      </div>
    </section>
  );
}
