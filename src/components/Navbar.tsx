"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#skills", label: "Skills" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracker — narrow band below nav, stops at 40% from bottom
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-60px 0px -40% 0px", threshold: 0 }
    );
    links.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Mobile menu: ESC close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Mobile menu: body scroll lock
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <a href="#sobre" className="skip-to-content">Ir para o conteúdo</a>
      <nav
        className="nav-wrap"
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
          background: "#0d0d0dbb",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 2.5rem",
          boxShadow: scrolled ? "0 8px 30px #00000077" : "none",
          transition: "box-shadow .3s",
        }}
      >
        <div
          style={{
            fontWeight: 900,
            fontSize: "1.2rem",
            color: "var(--accent)",
            letterSpacing: "-.02em",
          }}
        >
          &lt;Carlosho /&gt;
        </div>

        <ul className="nav-links" style={{ display: "flex", gap: "2rem", listStyle: "none" }}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={`nav-link${activeId === href.slice(1) ? " active" : ""}`}
                style={{ textDecoration: "none", fontSize: ".88rem" }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`nav-hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div
        id="nav-mobile-menu"
        className={`nav-mobile-overlay${menuOpen ? " active" : ""}`}
        onClick={close}
        aria-hidden={!menuOpen}
      >
        <nav className="nav-mobile-menu">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`nav-mobile-link${activeId === href.slice(1) ? " active" : ""}`}
              onClick={close}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
