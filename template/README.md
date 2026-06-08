# MERN Starter

Template MERN (MongoDB + Express + React + Node) con:

- ⚛️ React 18 + Vite
- 🎨 Material UI (MUI)
- 🔄 Redux Toolkit Query
- 🐳 Docker Compose (dev & production)
- 🌐 Nginx reverse proxy

## Struttura

```
mern-starter/
├── client/          # Frontend React + Vite + MUI + RTK Query
├── server/          # Backend Express + Mongoose
├── infra/           # Docker Compose + Nginx
├── package.json     # Root workspace
└── README.md
```

## Requisiti

- Node.js 18+
- npm 9+ (workspaces)
- Docker + Docker Compose (opzionale)

## Sviluppo locale (senza Docker)

1. Avvia MongoDB localmente (es. con Docker: `docker run -d -p 27017:27017 --name mongo mongo:7`)
2. Crea `server/.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern_starter
```

3. Installa le dipendenze:

```bash
npm install
```

4. Avvia client e server insieme:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## Sviluppo con Docker

```bash
cd infra
docker-compose -f docker-compose.dev.yml up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- MongoDB: mongodb://localhost:27017

## Produzione con Docker

1. Build del client:

```bash
npm install
npm run build
```

2. Avvia lo stack produzione:

```bash
cd infra
docker-compose -f docker-compose.pro.yml up --build
```

L'applicazione sarà disponibile su http://localhost (porta 80).

## Variabili d'ambiente

### Server (`server/.env`)

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://root:example@mongo:27017/mern_starter?authSource=admin
```

### Client (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## Licenza

MIT
