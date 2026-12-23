# RT-PBEM: Real Time Public Bus Events Management

Control-center dashboard for AI-detected events on public buses. HIT two-semester project with Egged.

## Run the dashboard

Needs Node.js 22.12 or newer.

```powershell
cd client
npm install
npm run dev
```

Opens on http://localhost:5173 with simulated alerts, no server needed.

To use the real server, copy `client/.env.example` to `client/.env`, set `VITE_USE_MOCKS=false` and restart.

Other commands: `npm test`, `npm run lint`, `npm run build`.

## Docs

- [Project brief](docs/PROJECT.md)
- [Sprint 1](docs/SPRINT1.md)
- [API contract proposal](docs/API.md)
- [How the two sides work together](AGENTS.md)
