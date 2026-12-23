// Simulates the Express server in the browser: same functions, same data shapes as httpBackend.
// All buses, places and events here are invented.
const BUSES = [
  { id: '71-204', line: '3', camerasOnline: 4, camerasTotal: 4 },
  { id: '71-318', line: '26', camerasOnline: 4, camerasTotal: 4 },
  { id: '82-057', line: '71', camerasOnline: 3, camerasTotal: 4 },
  { id: '82-113', line: '89', camerasOnline: 4, camerasTotal: 4 },
  { id: '90-441', line: '143', camerasOnline: 0, camerasTotal: 4, online: false },
  { id: '90-502', line: '172', camerasOnline: 4, camerasTotal: 4 },
]

const PLACES = [
  'Golomb St, Holon',
  'Sokolov St, Holon',
  'Holon Junction',
  'Balfour St, Bat Yam',
  'Arlozorov Terminal, Tel Aviv',
]

const SCENARIOS = [
  { type: 'passenger_fall', level: 'critical', camera: 'inside_rear', objects: [['person on floor', 0.34, 0.55, 0.36, 0.28], ['person', 0.12, 0.2, 0.14, 0.55]] },
  { type: 'smoke_fire', level: 'critical', camera: 'inside_rear', objects: [['smoke', 0.48, 0.12, 0.38, 0.42]] },
  { type: 'violence', level: 'critical', camera: 'inside_front', objects: [['person', 0.3, 0.2, 0.18, 0.6], ['person', 0.46, 0.18, 0.2, 0.62]] },
  { type: 'unattended_object', level: 'warning', camera: 'inside_front', objects: [['backpack', 0.56, 0.6, 0.15, 0.22]] },
  { type: 'door_obstruction', level: 'warning', camera: 'door', objects: [['person', 0.4, 0.16, 0.2, 0.7]] },
  { type: 'overcrowding', level: 'info', camera: 'inside_front', objects: [['person', 0.08, 0.24, 0.13, 0.56], ['person', 0.25, 0.2, 0.14, 0.6], ['person', 0.44, 0.24, 0.13, 0.56], ['person', 0.62, 0.2, 0.15, 0.6], ['person', 0.81, 0.26, 0.12, 0.54]] },
]

const pick = (list) => list[Math.floor(Math.random() * list.length)]
const minutesAgo = (n) => new Date(Date.now() - n * 60000).toISOString()

export function createMockBackend({ intervalMs = 20000 } = {}) {
  const buses = BUSES.map((bus) => ({ online: true, updatedAt: minutesAgo(0), ...bus }))
  const events = new Map()
  let nextId = 1

  const addEvent = (scenario, bus, place, detectedAt, status = 'new') => {
    const confidence = 0.72 + Math.random() * 0.25
    const event = {
      id: `demo-${nextId++}`,
      type: scenario.type,
      level: scenario.level,
      status,
      busId: bus.id,
      line: bus.line,
      camera: scenario.camera,
      location: { label: place },
      confidence,
      detections: scenario.objects.map(([label, x, y, width, height]) => ({
        label,
        confidence,
        box: { x, y, width, height },
      })),
      snapshotUrl: null,
      detectedAt,
      updatedAt: detectedAt,
    }
    events.set(event.id, event)
    return event
  }

  addEvent(SCENARIOS[0], buses[1], PLACES[1], minutesAgo(2))
  addEvent(SCENARIOS[3], buses[2], PLACES[2], minutesAgo(6), 'acknowledged')
  addEvent(SCENARIOS[4], buses[0], PLACES[0], minutesAgo(9))
  addEvent(SCENARIOS[5], buses[5], PLACES[4], minutesAgo(14))
  addEvent(SCENARIOS[2], buses[3], PLACES[3], minutesAgo(41), 'resolved')
  addEvent(SCENARIOS[1], buses[0], PLACES[2], minutesAgo(58), 'false_alarm')

  return {
    listEvents: async () => [...events.values()],
    listBuses: async () => buses,
    updateEventStatus: async (id, status) => {
      const current = events.get(id)
      if (!current) throw new Error('This alert no longer exists')
      const updated = { ...current, status, updatedAt: new Date().toISOString() }
      events.set(id, updated)
      return updated
    },
    connect: ({ onMessage, onStatus }) => {
      onStatus('live')
      const timer = setInterval(() => {
        const bus = pick(buses.filter((b) => b.online))
        const data = addEvent(pick(SCENARIOS), bus, pick(PLACES), new Date().toISOString())
        onMessage({ type: 'event.created', data })
      }, intervalMs)
      return () => clearInterval(timer)
    },
  }
}
