# RT-PBEM: Real Time Public Bus Events Management

When someone falls on a bus or a fight breaks out, the cameras record it, but usually nobody watches until
later. This system spots the event as it happens and shows it to a control-center operator, who can respond
right away.

A two-semester Computer Science project at HIT, in cooperation with Egged. Guide: Netanel Ben Hamo.

![The dashboard: open alerts on the left, and the selected alert with its camera view, details and actions](docs/images/dashboard.jpg)

*Simulated data. No real buses, passengers or footage.*

## How it works

```mermaid
flowchart LR
  A[Bus cameras] --> B[AI process<br/>Python, OpenCV, YOLO]
  B --> C[Server<br/>Node.js, Express]
  C -- live alerts --> D[Control center<br/>React]
  D -- response --> C
```

## Where it stands

| Part | Folder | Status |
| --- | --- | --- |
| Control center | `client/` | Works on simulated data: live alerts, search and filters, alert details, bus and camera status |
| Server | `server/` | Not started. Sprint 1 task |
| AI process | | Not started. Comes after sprint 1 |

The current checklist is in [Sprint 2](docs/SPRINT2.md).

## Run the control center

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22.12 or newer.

```powershell
git clone -b client https://github.com/AdirBuskila/rt-pbem.git
cd rt-pbem/client
npm install
npm run dev
```

Open http://localhost:5173. No server is needed: a new simulated alert arrives every 20 seconds.

### Connect it to the real server

1. Copy `client/.env.example` to `client/.env`.
2. Set `VITE_USE_MOCKS=false`, and `VITE_API_URL` to the server's address.
3. Restart `npm run dev`.

The server has to follow the [API contract](docs/API.md).

### Before you push

Run these in `client/`. GitHub runs them too.

```powershell
npm test
npm run lint
npm run build
```

## Working together

| Branch | Who | What goes there |
| --- | --- | --- |
| `client` | Adir, Yuri | `client/` |
| `server` | Ido, Arik, Amit | `server/` |
| `main` | Everyone | Only after a shared review and Netanel's approval |

Using a coding agent? Have it read [AGENTS.md](AGENTS.md) first.

## Docs

- [Project brief](docs/PROJECT.md): goals, stack, deliverables and open questions
- [Sprint 1](docs/SPRINT1.md) and [Sprint 2](docs/SPRINT2.md): tasks and progress
- [API contract](docs/API.md): what the client and server send each other. A proposal until the server team agrees
- [Team and agent rules](AGENTS.md): ownership, branches and how to change the contract
