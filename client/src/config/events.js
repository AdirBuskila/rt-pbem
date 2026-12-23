// The single source of truth for what the UI knows about events.
// PROVISIONAL: these event types are our guess. Sprint 1 does not list any, so confirm them with Netanel.
export const EVENT_TYPES = {
  passenger_fall: 'Passenger fall',
  violence: 'Violence on board',
  smoke_fire: 'Smoke or fire',
  unattended_object: 'Unattended object',
  overcrowding: 'Overcrowding',
  door_obstruction: 'Door obstruction',
}

export const LEVELS = {
  critical: { label: 'Critical', rank: 0 },
  warning: { label: 'Warning', rank: 1 },
  info: { label: 'Info', rank: 2 },
}

export const STATUSES = {
  new: 'New',
  acknowledged: 'Acknowledged',
  resolved: 'Resolved',
  false_alarm: 'False alarm',
}

export const CAMERAS = {
  inside_front: 'Inside, front',
  inside_rear: 'Inside, rear',
  door: 'Door',
  outside_front: 'Outside, front',
}

// Unknown values can arrive if the backend adds a type first: show them, never crash.
export const labelFor = (map, key) => {
  const entry = map[key]
  if (!entry) return String(key ?? 'Unknown').replaceAll('_', ' ')
  return typeof entry === 'string' ? entry : entry.label
}

export const isOpen = (event) => event.status === 'new' || event.status === 'acknowledged'
