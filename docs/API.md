# API contract (proposal)

Written by the client side. **Not agreed with the server team yet**, except `/api/hello`, which is a sprint 1 task.
Base URL in development: `http://localhost:3000`. All times are ISO 8601 in UTC.

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| GET | `/api/hello` | | the message `Hello Bus Project` |
| GET | `/api/events` | | array of Event |
| POST | `/api/events` | new event, see below | `201` and the saved Event |
| PATCH | `/api/events/{id}` | `{ "status": "acknowledged" }` | the updated Event |
| GET | `/api/buses` | | array of Bus. Not a sprint 2 task: until it exists, `404` is fine |

Live updates use Socket.IO on the same address, see below.
The server must allow CORS from `http://localhost:5173`, for Express and for Socket.IO separately.

## Event

```json
{
  "id": "665f1c",
  "type": "passenger_fall",
  "level": "critical",
  "status": "new",
  "busId": "71-318",
  "line": "26",
  "camera": "inside_rear",
  "location": { "label": "Sokolov St, Holon" },
  "confidence": 0.91,
  "detections": [
    { "label": "person", "confidence": 0.91, "box": { "x": 0.34, "y": 0.55, "width": 0.36, "height": 0.28 } }
  ],
  "image_url": "https://images.example.com/665f1c.jpg",
  "detectedAt": "2026-12-23T17:20:00Z",
  "updatedAt": "2026-12-23T17:20:00Z"
}
```

- `level`: `critical`, `warning`, `info`
- `status`: `new`, `acknowledged`, `resolved`, `false_alarm`
- `box`: top-left corner and size, as fractions (0 to 1) of the image. In YOLO terms this is `xywhn`
  with the corner instead of the center.
- `id`: MongoDB calls it `_id`. The server must send it as `id`.
- `image_url`: required, set by Netanel in sprint 2. The address of the image in the external image service.
- `camera`, `confidence` and `detections` are optional.
- `updatedAt` must change on every update. The dashboard uses it to ignore late, older copies.
  Mongoose does this with `timestamps: true`.

## Creating an event

`POST /api/events`. This body also works as a dummy event in Postman:

```json
{
  "type": "passenger_fall",
  "level": "critical",
  "busId": "71-318",
  "line": "26",
  "location": { "label": "Sokolov St, Holon" },
  "image_url": "https://images.example.com/665f1c.jpg"
}
```

- All six fields are required. If one is missing, nothing is saved and the server answers `400` with
  `{ "message": "image_url is required" }`.
- May also be sent: `camera`, `confidence`, `detections`, and `detectedAt` (default: now).
- The server sets `id`, `status` (`new`) and `updatedAt`.

## Bus

```json
{ "id": "71-318", "line": "26", "online": true, "camerasOnline": 4, "camerasTotal": 4, "updatedAt": "2026-12-23T17:20:00Z" }
```

## Live updates (Socket.IO)

Use the `socket.io` package on the server, version 4, with its default path and namespace.
The server sends to every connected client, including the one that made the change:

| Message | Sent after | Data |
| --- | --- | --- |
| `event:new` | `POST /api/events` saved an event | the full Event |
| `event:updated` | `PATCH /api/events/{id}` saved a change | the full Event |
| `bus:updated` | a bus changed. Not a sprint 2 task | the full Bus |

The data is the object itself, with the same fields as in the GET response.

The dashboard reconnects by itself and calls the GET endpoints again on every connect.
