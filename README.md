# Landing Page Institucional — Artemus Alachev

Projeto React + Vite + TypeScript + Tailwind CSS v4, exportado do Figma Make e adaptado para deploy em produção.

Design original: https://www.figma.com/design/EOt4fWmFfLMh0wdVNZy4MM/Landing-Page-Institucional

## Desenvolvimento local

```bash
npm install
npm run dev
```

Servidor sobe em `http://localhost:5173`.

## Build de produção

```bash
npm run build      # gera /dist
npm run preview    # serve /dist localmente para teste
```

## Deploy na Vercel

Configuração padrão (sem `vercel.json` — não há rotas client-side):

| Campo | Valor |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node Version | 18.x ou superior |

Basta importar o repositório no painel da Vercel — ela detecta tudo automaticamente.

## Estrutura

```
.
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts          # plugin figma:asset/ resolve para src/assets
├── postcss.config.mjs
└── src/
    ├── main.tsx
    ├── app/
    │   ├── App.tsx
    │   └── components/
    │       ├── Header.tsx, HeroSection.tsx, AboutSection.tsx,
    │       ├── ServicesSection.tsx, TestimonialsSection.tsx,
    │       ├── ContactSection.tsx, Footer.tsx, WhatsAppButton.tsx
    │       └── figma/ImageWithFallback.tsx
    ├── assets/                       # imagens em WebP
    └── styles/
        ├── index.css                 # entry CSS
        ├── fonts.css                 # IBM Plex Serif + Montserrat (Google Fonts)
        ├── tailwind.css
        └── theme.css                 # variáveis de cor da marca
