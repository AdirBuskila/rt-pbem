# API contract (proposal)

Written by the frontend side. **Not agreed with the backend team yet.**
Base URL in development: `http://localhost:8000`. All times are ISO 8601 in UTC.

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| GET | `/api/events` | | array of Event |
| PATCH | `/api/events/{id}` | `{ "status": "acknowledged" }` | the updated Event |
| GET | `/api/buses` | | array of Bus |
| WS | `/ws/events` | | messages, see below |

The backend must allow CORS from `http://localhost:5173`.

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
  "snapshotUrl": "http://localhost:8000/media/665f1c.jpg",
  "detectedAt": "2026-12-23T17:20:00Z",
  "updatedAt": "2026-12-23T17:20:00Z"
}
```

- `level`: `critical`, `warning`, `info`
- `status`: `new`, `acknowledged`, `resolved`, `false_alarm`
- `box`: top-left corner and size, as fractions (0 to 1) of the image. In YOLO terms this is `xywhn`
  with the corner instead of the center.
- `snapshotUrl` may be `null`.
- `updatedAt` must change on every update. The dashboard uses it to ignore late, older copies.

## Bus

```json
{ "id": "71-318", "line": "26", "online": true, "camerasOnline": 4, "camerasTotal": 4, "updatedAt": "2026-12-23T17:20:00Z" }
```

## WebSocket messages

`{ "type": "event.created" | "event.updated" | "bus.updated", "data": <Event or Bus> }`

The dashboard reconnects by itself and calls the GET endpoints again after a drop.
