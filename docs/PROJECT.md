# Project brief

**AI Real Time Public Bus Events System (RT-PBEM)**, HIT project center, project 462.
Client: Egged. Guide: Netanel Ben Hamo. Runs 18.10.2026 to 1.7.2027.
Official page: https://hit-projects-center.com/Project/462

Moodle still lists the course under the old name, "AI Trafficjam Optimizer". The team moved to this project.

## What it does

Cameras in and around a bus are analysed on the bus. Selected events become structured alerts with an
image or short clip, and reach a control center in real time so an operator can respond.

Camera video -> OpenCV + YOLO -> Event Engine -> FastAPI + MongoDB -> WebSocket -> React dashboard

## Stack set by the brief

- Frontend: React, Vite, Axios, Tailwind / CSS
- Backend: Python, FastAPI, Uvicorn, WebSocket, Pydantic, MongoDB
- AI: OpenCV, YOLO. Edge device: NVIDIA Jetson Orin Nano or an alternative
- Tools: Postman, GitHub, VS Code

## Team

- Frontend: Adir, Yuri
- Backend: Ido, Arik, Amit

## Deliverables

- [ ] Control-center web app
- [ ] Specification document
- [ ] YouTube video (10 minutes)
- [ ] Poster
- [ ] Presentation
- [ ] GitHub link to the code
- [ ] Working prototype: video in, AI analysis, event, alert on the dashboard

## Still open

- **Sprint1.pdf has not been read.** Check its tasks against what is built here.
- The event types in `frontend/src/config/events.js` are a guess until then.
- `docs/API.md` is a proposal the backend team has not agreed to yet.
