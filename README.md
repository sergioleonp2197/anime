# Anime Velocity 2026

Aplicacion full-stack para un portal anime con enfoque comercial. El proyecto muestra un catalogo de animes populares, una vista de detalle por titulo, enlaces de afiliacion hacia streaming y un formulario para capturar correos en una newsletter.

No usa base de datos. El backend consume la API publica de Jikan, guarda cache en memoria y, si la API externa falla, responde con un catalogo local de respaldo. Los registros de newsletter se persisten en un archivo JSON.

## Que hace el proyecto

- Muestra un home con catalogo anime, buscador, filtro por genero, ranking semanal y calendario simulado de emision.
- Permite abrir una pagina de detalle por anime con informacion extendida y acceso a trailer si existe.
- Genera enlaces de afiliacion a Crunchyroll a partir del titulo del anime.
- Captura correos desde un formulario de newsletter y los guarda en disco.
- Expone una API REST simple para catalogo, detalle y metricas de newsletter.

## Como funciona

### Flujo general

1. El frontend React pide `GET /api/anime/trending?limit=24` al cargar la portada.
2. El backend consulta Jikan (`/top/anime`), transforma la respuesta al tipo interno `AnimeItem` y la guarda temporalmente en cache.
3. Si Jikan no responde o falla, el backend usa `apps/backend/src/data/sampleAnime.ts` como fallback.
4. El frontend deriva varias secciones a partir de ese mismo catalogo: destacados, ultimos episodios, top semanal y calendario.
5. Cuando el usuario entra a `/anime/:id`, el frontend pide `GET /api/anime/:id`.
6. El formulario de newsletter envia `POST /api/newsletter/subscribe`; el backend valida el payload con Zod y escribe el lead en un JSON local.

### Frontend

- Stack: React 19, Vite, TypeScript, React Router, React Query.
- La ruta `/` renderiza la portada.
- La ruta `/anime/:id` renderiza el detalle.
- React Query cachea respuestas de anime por 5 minutos para evitar refetch agresivo.
- El cliente usa `VITE_API_URL` y, en desarrollo, Vite redirige `/api` al backend en `http://localhost:8080`.

### Backend

- Stack: Fastify, TypeScript, Zod.
- Plugins activos: CORS, Helmet, compresion y rate limit.
- Variables como `JIKAN_BASE_URL`, `CACHE_TTL_SECONDS` y `NEWSLETTER_STORE_PATH` controlan integracion externa, cache y persistencia.
- El cache en memoria evita repetir llamadas a Jikan durante el TTL configurado.
- Los correos del newsletter se guardan por defecto en `apps/backend/data/subscribers.json`.

## Arquitectura

```text
apps/
  backend/
    src/server.ts                 # servidor Fastify
    src/routes/                   # endpoints /api/anime y /api/newsletter
    src/services/animeService.ts  # Jikan + mapeo + cache + fallback
    src/services/newsletterService.ts
    src/data/sampleAnime.ts       # catalogo local de respaldo
  frontend/
    src/pages/HomePage.tsx        # landing principal
    src/pages/AnimePage.tsx       # detalle por anime
    src/api/client.ts             # cliente HTTP del frontend
    src/hooks/                    # consultas con React Query
```

## Requisitos

- Node.js 22+
- npm 10+

## Instalacion

```bash
npm install
```

## Variables de entorno

Copiar los archivos de ejemplo:

```powershell
Copy-Item apps/backend/.env.example apps/backend/.env
Copy-Item apps/frontend/.env.example apps/frontend/.env
```

### Backend (`apps/backend/.env`)

```env
PORT=8080
HOST=0.0.0.0
FRONTEND_ORIGIN=http://localhost:5173
JIKAN_BASE_URL=https://api.jikan.moe/v4
CACHE_TTL_SECONDS=180
RATE_LIMIT_MAX=120
NEWSLETTER_STORE_PATH=
```

### Frontend (`apps/frontend/.env`)

```env
VITE_API_URL=/api
```

## Desarrollo

Levanta frontend y backend al mismo tiempo:

```bash
npm run dev
```

URLs locales:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8080`
- Healthcheck: `http://localhost:8080/api/health`

Tambien puedes correr cada app por separado:

```bash
npm run dev -w apps/backend
npm run dev -w apps/frontend
```

## Build

```bash
npm run build
```

Para previsualizar solo el frontend compilado:

```bash
npm run preview -w apps/frontend
```

## Endpoints principales

- `GET /api/health`
- `GET /api/anime/trending?limit=12`
- `GET /api/anime/:id`
- `POST /api/newsletter/subscribe`
- `GET /api/newsletter/metrics`

## Ejemplos de uso

### 1. Ver el catalogo

Abrir `http://localhost:5173` carga la portada con:

- un anime destacado
- listado de animes en emision
- directorio filtrable por texto y genero
- ranking semanal
- formulario de newsletter

### 2. Consultar el catalogo desde la API

```bash
curl http://localhost:8080/api/anime/trending?limit=3
```

Respuesta esperada:

```json
{
  "data": [
    {
      "id": 5114,
      "title": "Fullmetal Alchemist: Brotherhood",
      "synopsis": "Two brothers challenge the limits of alchemy...",
      "image": "https://...",
      "score": 9.1,
      "episodes": 64,
      "year": 2009,
      "genres": ["Action", "Adventure", "Drama"],
      "affiliateUrl": "https://www.crunchyroll.com/search?q=..."
    }
  ],
  "source": "catalog"
}
```

### 3. Consultar un anime puntual

```bash
curl http://localhost:8080/api/anime/5114
```

Uso en la interfaz:

- entrar a `http://localhost:5173/anime/5114`
- ver detalle, score, episodios, generos y enlaces externos

### 4. Registrar un lead en la newsletter

```bash
curl -X POST http://localhost:8080/api/newsletter/subscribe -H "Content-Type: application/json" -d "{\"email\":\"demo@example.com\",\"source\":\"hero-cta\",\"acceptedTerms\":true}"
```

Respuesta posible:

```json
{
  "created": true,
  "message": "You are now on the early access list"
}
```

Si el correo ya existe, responde `200` con:

```json
{
  "created": false,
  "message": "Email already subscribed"
}
```

### 5. Revisar metricas simples del newsletter

```bash
curl http://localhost:8080/api/newsletter/metrics
```

Respuesta:

```json
{
  "data": {
    "subscribers": 1
  }
}
```

## Notas tecnicas

- El frontend no consume `GET /api/newsletter/metrics`; ese endpoint queda listo para un dashboard o panel admin.
- No hay autenticacion ni base de datos en esta version.
- Si Jikan falla, el sistema sigue funcionando con el catalogo local de `sampleAnime.ts`.
- La persistencia de newsletter es suficiente para demo o MVP, pero no para alto volumen o multiusuario concurrente.
