export default function Strip() {
  return (
    <div
      className="strip reveal"
      style={{
        position: "relative",
        zIndex: 1,
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "1.1rem 2rem",
      }}
    >
      <p style={{ fontSize: ".85rem", color: "var(--muted)", letterSpacing: ".01em" }}>
        <span style={{ color: "var(--accent)", fontWeight: 700 }}>5+</span>
        {" anos de experiência · "}
        <span style={{ color: "var(--accent)", fontWeight: 700 }}>10+</span>
        {" projetos entregues"}
      </p>
    </div>
  );
}
