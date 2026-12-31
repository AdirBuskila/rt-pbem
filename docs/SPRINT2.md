# Sprint 2: dummy events, database and real-time updates

Our checklist, summarized from Netanel's Sprint2.pdf.

## Everyone

- [ ] Learn: what an event is made of (type, bus, time, location, status, image link)
- [ ] Learn: how React calls an API with axios, and what Socket.IO is
- [ ] Open MongoDB Atlas and put the connection string in a local `.env`
- [ ] Install Postman and each side's libraries

## Client

- [ ] Learn `useEffect` and axios (used in `client/src/state/useLiveEvents.js` and `client/src/api/httpBackend.js`)
- [x] Dashboard with the list of events and their handling status
- [x] Listen to Socket.IO and add a new event without a refresh (`event:new`)
- [x] Receive `event:updated` and update every open screen

## Server

- [ ] Mongoose `Event` model, with `image_url` as a required field
- [ ] `POST /api/events` and `GET /api/events`
- [ ] Send `event:new` with Socket.IO after an event is saved
- [ ] Check with Postman that an event without its required fields is not created

The client also needs `PATCH /api/events/{id}` and `event:updated`. The server list in the PDF does not
mention them, but without them an operator cannot change a status. See [API.md](API.md).

## Python and AI, both sides

- [ ] Learn basic Python: running a file, functions, conditions and loops
- [ ] Learn how YOLOv8 is used to detect events. System tests still use dummy events

## Done when

- [ ] A dummy event sent to the server is saved in MongoDB and appears immediately in two open browsers.
- Every change to `main` has a shared review and Netanel's approval.
