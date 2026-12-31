# Project brief

**AI Real Time Public Bus Events System (RT-PBEM)**, HIT project center, project 462.
Client: Egged. Guide: Netanel Ben Hamo. Runs 18.10.2026 to 1.7.2027.
Official page: https://hit-projects-center.com/Project/462

Moodle still lists the course under the old name, "AI Trafficjam Optimizer". The team moved to this project.

## What it does

Cameras in and around a bus are analysed on the bus. Selected events become structured alerts with an
image or short clip, and reach a control center in real time so an operator can respond.

Camera video -> Python AI process (OpenCV + YOLO) -> Node.js server + MongoDB -> Socket.IO -> React site

## Stack

- Client: React, Vite, JavaScript only, Axios, Socket.IO, Tailwind / CSS
- Server: Node.js with Express, using `import` syntax. Sprint 2 adds MongoDB Atlas, Mongoose and Socket.IO
- AI: a separate Python process with OpenCV and YOLO. Edge device: NVIDIA Jetson Orin Nano or an alternative
- Tools: Postman, GitHub, VS Code

The project page says the server is Python with FastAPI. Sprint 1 is newer and says Node.js with Express,
so we follow sprint 1.

## Team

- Client: Adir, Yuri
- Server: Ido, Arik, Amit

## Deliverables

- [ ] Control-center web app
- [ ] Specification document
- [ ] YouTube video (10 minutes)
- [ ] Poster
- [ ] Presentation
- [ ] GitHub link to the code
- [ ] Working prototype: video in, AI analysis, event, alert on the dashboard

## Still open

- Which events must be detected? The types in `client/src/config/events.js` are a guess.
- `docs/API.md` is a proposal the server team has not agreed to yet.
- How the Python AI process hands events to the Node.js server.
