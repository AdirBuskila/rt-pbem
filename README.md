# RT-PBEM: Real Time Public Bus Events Management

Control-center dashboard for AI-detected events on public buses. HIT two-semester project with Egged.

## Run the dashboard

Needs Node.js 22.12 or newer.

```powershell
cd frontend
npm install
npm run dev
```

Opens on http://localhost:5173 with simulated alerts, no backend needed.

To use the real backend, create `frontend/.env.local` with `VITE_USE_MOCKS=false` and restart.

Other commands: `npm test`, `npm run lint`, `npm run build`.

## Docs

- [Project brief](docs/PROJECT.md)
- [API contract proposal](docs/API.md)
- [How the two sides work together](AGENTS.md)
