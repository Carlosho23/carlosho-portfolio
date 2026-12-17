"use client";

import SectionHeader from "./SectionHeader";

type Skill = { name: string; src?: string; svg?: string; tier?: "familiar" };
type Category = { id: string; label: string; skills: Skill[] };

const categories: Category[] = [
  {
    id: "backend",
    label: "Backend",
    skills: [
      {
        name: "C# / .NET 8",
        svg: `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="12" fill="#512BD4"/><text x="50%" y="40%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="13" font-weight="800" font-family="system-ui">.NET 8</text><text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="26" font-weight="900" font-family="monospace">C#</text></svg>`,
      },
      {
        name: "Java 8–21",
        svg: `<svg viewBox="0 0 128 128"><path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/><path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 0-42.731 10.67-22.324 34.187z"/><path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.386-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0 .002.359-.327.468-.617z"/><path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.206 34.211c-20.08 15.862-4.583 24.916-.006 35.234-11.711-10.557-20.291-19.865-14.532-28.512C58.169 28.234 89.718 20.536 76.491 1.587z"/><path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"/></svg>`,
      },
      { name: "Spring Boot", src: "/Spring_Boot.svg" },
      { name: "PHP 7–8", src: "/PHP.svg" },
      {
        name: "REST APIs",
        svg: `<svg viewBox="0 0 128 128"><rect x="8" y="8" width="112" height="112" rx="12" fill="#f97316"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="22" font-weight="800" font-family="monospace">API</text></svg>`,
      },
      {
        name: "Microserviços",
        svg: `<svg viewBox="0 0 128 128"><circle cx="64" cy="24" r="14" fill="#f97316"/><circle cx="24" cy="88" r="14" fill="#f97316"/><circle cx="104" cy="88" r="14" fill="#f97316"/><line x1="64" y1="38" x2="24" y2="74" stroke="#f97316" stroke-width="4"/><line x1="64" y1="38" x2="104" y2="74" stroke="#f97316" stroke-width="4"/><line x1="38" y1="88" x2="90" y2="88" stroke="#f97316" stroke-width="4"/></svg>`,
      },
      {
        name: "JPA / SQL",
        svg: `<svg viewBox="0 0 128 128"><rect x="8" y="8" width="112" height="112" rx="12" fill="#336791"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="22" font-weight="800" font-family="monospace">SQL</text></svg>`,
      },
      {
        name: "EF Core",
        svg: `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="12" fill="#1E7F3F"/><text x="50%" y="43%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="26" font-weight="800" font-family="monospace">EF</text><text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="13" font-weight="600" font-family="system-ui">Core</text></svg>`,
        tier: "familiar",
      },
      { name: "Node.js", src: "/Node.js.svg", tier: "familiar" },
      {
        name: "Python",
        svg: `<svg viewBox="0 0 128 128"><path fill="#3776AB" d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z"/><path fill="#FFC331" d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521H91.682zm-13.112 60.343c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z"/></svg>`,
        tier: "familiar",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      {
        name: "React",
        svg: `<svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="11.4" fill="#61DAFB"/><ellipse cx="64" cy="64" rx="60" ry="22" fill="none" stroke="#61DAFB" stroke-width="7"/><ellipse cx="64" cy="64" rx="60" ry="22" fill="none" stroke="#61DAFB" stroke-width="7" transform="rotate(60 64 64)"/><ellipse cx="64" cy="64" rx="60" ry="22" fill="none" stroke="#61DAFB" stroke-width="7" transform="rotate(120 64 64)"/></svg>`,
      },
      {
        name: "Angular 17",
        svg: `<svg viewBox="0 0 128 128"><path fill="#DD0031" d="M63.81 2.294L5.885 23.463l9.079 78.588L63.81 128l48.846-25.949 9.079-78.588z"/><path fill="#C3002F" d="M63.81 2.294v125.67l48.846-25.949 9.079-78.588z"/><path fill="#fff" d="M63.81 19.582L24.368 99.229h14.857l7.83-19.556h33.437l7.83 19.556h14.857L63.81 19.582zm0 25.475l12.226 30.51H51.584l12.226-30.51z"/></svg>`,
      },
      {
        name: "TypeScript",
        svg: `<svg viewBox="0 0 128 128"><path fill="#3178C6" d="M2 63.91v62.5h125v-125H2zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73l4.6-2.64 3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H57.16v46.23H45.65V69.26H29.38v-5a49.19 49.19 0 01.14-5.16c.06-.08 10-.12 22-.1h21.81z"/></svg>`,
      },
      { name: "JavaScript", src: "/JavaScript.svg" },
      { name: "HTML5", src: "/HTML5.svg" },
      { name: "Next.js", src: "/Next.js.svg", tier: "familiar" },
      {
        name: "Tailwind CSS",
        svg: `<svg viewBox="0 0 128 128"><path d="M64.004 25.602c-17.067 0-27.73 8.53-32 25.597 6.398-8.531 13.867-11.73 22.398-9.597 4.871 1.214 8.352 4.746 12.207 8.652C72.883 56.629 80.145 64 96.004 64c17.066 0 27.73-8.531 32-25.602-6.399 8.536-13.867 11.735-22.399 9.602-4.87-1.215-8.347-4.746-12.207-8.652-6.27-6.375-13.531-13.746-29.394-13.746zM32.004 64c-17.066 0-27.73 8.531-32 25.602C6.402 81.066 13.87 77.867 22.402 80c4.871 1.215 8.352 4.746 12.207 8.652 6.274 6.375 13.536 13.746 29.395 13.746 17.066 0 27.73-8.53 32-25.597-6.399 8.531-13.867 11.73-22.399 9.597-4.87-1.214-8.347-4.746-12.207-8.652C55.128 71.371 47.868 64 32.004 64z" fill="#38BDF8"/></svg>`,
        tier: "familiar",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    skills: [
      { name: "Android Nativo", src: "/Android.svg" },
      { name: "Ionic", src: "/Ionic.svg", tier: "familiar" },
    ],
  },
  {
    id: "data",
    label: "Banco de dados",
    skills: [
      { name: "PostgreSQL", src: "/PostgresSQL.svg" },
      { name: "Oracle DB", src: "/Oracle.svg" },
      { name: "Redis", src: "/Redis.svg" },
      {
        name: "SQL Server",
        svg: `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="12" fill="#CC2927"/><text x="50%" y="42%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="13" font-weight="800" font-family="system-ui">SQL</text><text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="12" font-weight="600" font-family="system-ui">Server</text></svg>`,
      },
    ],
  },
  {
    id: "mensageria",
    label: "Mensageria",
    skills: [
      {
        name: "RabbitMQ",
        svg: `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="12" fill="#FF6600"/><rect x="20" y="12" width="26" height="44" rx="6" fill="white"/><rect x="82" y="12" width="26" height="44" rx="6" fill="white"/><rect x="16" y="46" width="96" height="68" rx="6" fill="white"/><rect x="76" y="62" width="16" height="16" rx="3" fill="#FF6600"/></svg>`,
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps / Cloud",
    skills: [
      { name: "Docker", src: "/Docker.svg" },
      { name: "Linux Server", src: "/Linux.svg" },
      {
        name: "GCP",
        svg: `<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="12" fill="#4285F4"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="22" font-weight="900" font-family="system-ui">GCP</text></svg>`,
      },
      {
        name: "Kubernetes",
        svg: `<svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="60" fill="#326CE5"/><circle cx="64" cy="64" r="13" fill="white"/><g stroke="white" stroke-width="7" stroke-linecap="round"><line x1="64" y1="12" x2="64" y2="51"/><line x1="64" y1="77" x2="64" y2="116"/><line x1="12" y1="64" x2="51" y2="64"/><line x1="77" y1="64" x2="116" y2="64"/><line x1="29" y1="29" x2="55" y2="55"/><line x1="73" y1="73" x2="99" y2="99"/><line x1="99" y1="29" x2="73" y2="55"/><line x1="55" y1="73" x2="29" y2="99"/></g></svg>`,
      },
    ],
  },
  {
    id: "tools",
    label: "Ferramentas",
    skills: [
      {
        name: "Git / SVN",
        svg: `<svg viewBox="0 0 128 128"><path fill="#F34F29" d="M124.742 58.378L69.625 3.264c-3.172-3.174-8.32-3.174-11.497 0L46.685 14.71l14.518 14.518c3.375-1.139 7.243-.375 9.932 2.314 2.703 2.706 3.461 6.607 2.294 9.993l13.992 13.993c3.385-1.167 7.292-.413 9.994 2.295 3.78 3.777 3.78 9.9 0 13.679a9.673 9.673 0 01-13.683 0 9.677 9.677 0 01-2.105-10.521L68.574 47.933l-.002 34.341a9.708 9.708 0 012.559 1.828c3.778 3.777 3.778 9.898 0 13.683-3.779 3.777-9.904 3.777-13.679 0-3.778-3.785-3.778-9.906 0-13.683a9.65 9.65 0 013.167-2.11V47.333a9.581 9.581 0 01-3.167-2.105c-2.726-2.727-3.469-6.794-2.259-10.249L41.008 20.491 3.256 58.247a8.13 8.13 0 000 11.499l55.115 55.118c3.172 3.17 8.32 3.17 11.497 0l54.874-54.876a8.135 8.135 0 000-11.61z"/></svg>`,
      },
      { name: "GitHub", src: "/GitHub.svg" },
      { name: "Postman", src: "/Postman.svg", tier: "familiar" },
      { name: "Swagger", src: "/Swagger.svg", tier: "familiar" },
      { name: "Jira", src: "/Jira.svg", tier: "familiar" },
      { name: "Trello", src: "/Trello.svg", tier: "familiar" },
      { name: "NPM", src: "/NPM.svg", tier: "familiar" },
    ],
  },
];

export default function Skills() {
  return (
    <div
      id="skills"
      style={{ position: "relative", zIndex: 1, padding: "5rem 2rem", maxWidth: "1100px", margin: "0 auto" }}
    >
      <SectionHeader title="Stack técnico" />

      <div className="skills-list">
        {categories.map((cat) => (
          <div key={cat.id} className="skill-row reveal">
            <div className="skill-cat">{cat.label}</div>
            <div className="skill-chips">
              {cat.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`skill-chip${skill.tier === "familiar" ? " familiar" : ""}`}
                >
                  <span className="skill-chip-icon">
                    {skill.src ? (
                      <img src={skill.src} alt="" aria-hidden="true" />
                    ) : (
                      <span dangerouslySetInnerHTML={{ __html: skill.svg! }} />
                    )}
                  </span>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
