# Anime Velocity 2026

Plataforma full-stack para contenido anime con base de monetizacion:
- Catalogo trending (API externa con fallback local y cache)
- Afiliacion (links trackeados)
- Captacion de leads newsletter (persistencia JSON)
- Espacio para publicidad premium

## Stack
- Frontend: React 19 + Vite + TypeScript + React Query + React Router
- Backend: Fastify + TypeScript + Zod + Rate limit + Helmet + CORS + Compression
- Arquitectura: Monorepo npm workspaces

## Requisitos
- Node.js 22+
- npm 10+

## Instalacion
```bash
npm install
```

## Variables de entorno
1. Copiar `apps/backend/.env.example` a `apps/backend/.env`
2. Copiar `apps/frontend/.env.example` a `apps/frontend/.env`

## Desarrollo
```bash
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8080`
- Healthcheck: `http://localhost:8080/api/health`

## Build de produccion
```bash
npm run build
```

## Endpoints principales
- `GET /api/health`
- `GET /api/anime/trending?limit=12`
- `GET /api/anime/:id`
- `POST /api/newsletter/subscribe`
- `GET /api/newsletter/metrics`

## Roadmap Monetizacion 2026
- Integrar afiliados reales (Crunchyroll, Amazon, merch)
- Integrar ad server (Google Ad Manager)
- Paywall para watchlists premium y alertas
- SEO programatico para long-tail de titulos
