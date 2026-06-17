export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        padding: "2rem",
        color: "var(--muted)",
        fontSize: ".8rem",
        borderTop: "1px solid var(--border)",
      }}
    >
      <p>
        Feito com 🔥 por{" "}
        <span style={{ color: "var(--accent)", fontWeight: 700 }}>
          Carlosho
        </span>{" "}
        · 2026
      </p>
    </footer>
  );
}
