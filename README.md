# Carlosho — Portfólio

Portfólio pessoal de **Carlos Henrique**, Full Stack Developer com +5 anos de experiência em Java, Spring Boot, Angular, React e Android. Construído com Next.js 16 (App Router), React 19 e Tailwind CSS 4.

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16.2.9 (App Router) |
| UI | React 19.2.4 |
| Linguagem | TypeScript 5 |
| Estilos | Tailwind CSS 4 |
| OG Image | `next/og` (ImageResponse) |
| Deploy | Vercel |

---

## Funcionalidades

- **Particle canvas** animado no background (canvas 2D puro, sem libs)
- **Reveal animations** via `IntersectionObserver` — elementos entram ao scrollar
- **Timeline** de experiência profissional com animação de hover
- **Cards de projetos** com diagramas de arquitetura em SVG inline
- **Favicon customizado** — ícone SVG gerado no App Router (`src/app/icon.svg`)
- **Open Graph dinâmico** — imagem 1200×630 gerada em runtime com `ImageResponse`, usando avatar, nome e gradiente do tema
- **Download do CV** direto pela hero section
- **Scroll-to-top** flutuante
- Design totalmente responsivo (mobile-first)

---

## Estrutura

```
src/
├── app/
│   ├── favicon.ico           # Fallback ICO
│   ├── icon.svg              # Favicon principal (App Router)
│   ├── opengraph-image.tsx   # OG image gerada em runtime
│   ├── globals.css           # Tokens de design (CSS vars) + Tailwind
│   ├── layout.tsx            # Root layout + metadata
│   └── page.tsx              # Composição das seções
└── components/
    ├── Hero.tsx              # Headline, CTAs, download CV
    ├── Strip.tsx             # Banner de tecnologias
    ├── About.tsx             # Apresentação pessoal
    ├── Skills.tsx            # Stack técnico por categoria
    ├── Experience.tsx        # Timeline de experiência
    ├── Projects.tsx          # Projetos em destaque
    ├── Contact.tsx           # LinkedIn, e-mail, GitHub, CV
    ├── Footer.tsx
    ├── Navbar.tsx
    ├── ParticleCanvas.tsx    # Animação de partículas (canvas)
    ├── RevealObserver.tsx    # IntersectionObserver global
    ├── ScrollToTop.tsx
    └── SectionHeader.tsx
public/
├── avatar.png
├── cv-carlosho.pdf
└── *.svg                     # Logos das tecnologias
```

---

## Seções

| Seção | ID | Descrição |
|-------|----|-----------|
| Hero | — | Nome, cargo, CTAs e download do CV |
| Strip | — | Banner rolante com as tecnologias principais |
| About | `#sobre` | Apresentação e diferenciais |
| Skills | `#skills` | Stack técnico: Backend, Frontend, Mobile, DB, DevOps, Ferramentas |
| Experiência | `#experiencia` | Timeline com 3 posições (Controle da Mão, Projeto Coletor, Grupo Tracker) |
| Projetos | `#projetos` | Site Institucional (NDA), Vag Telemetria Automotiva com IA, EAD Microsserviços |
| Contato | `#contato` | LinkedIn, e-mail e GitHub com links diretos |

---

## Rodando localmente

**Pré-requisitos:** Node.js 18+

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Para visualizar a imagem Open Graph gerada dinamicamente:

```
http://localhost:3000/opengraph-image
```

---

## Build e deploy

```bash
# Build de produção
npm run build

# Iniciar servidor de produção
npm start

# Lint
npm run lint
```

O projeto está configurado para deploy automático na **Vercel** via push na branch `main`.

> Após o deploy, caso o WhatsApp ou outras redes ainda exibam um preview antigo, use o [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) para forçar o refresh do cache do link.

---

## Tema visual

As cores e tokens de design ficam em `src/app/globals.css`:

```css
--bg:      #0d0d0d   /* Background principal */
--bg3:     #1e1a17   /* Background de cards */
--accent:  #f97316   /* Laranja — cor primária */
--accent2: #fbbf24   /* Âmbar — cor secundária */
--grad:    linear-gradient(135deg, #f97316, #fbbf24)
--text:    #f1f0ee
--muted:   #a8a29e
```

---

## Contato

- **LinkedIn:** [linkedin.com/in/carlosho-dev](https://www.linkedin.com/in/carlosho-dev/)
- **GitHub:** [github.com/Carlosho23](https://github.com/Carlosho23)
- **E-mail:** carlosholiveira.dev@gmail.com
