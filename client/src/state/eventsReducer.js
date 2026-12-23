import { EVENT_TYPES, LEVELS, isOpen, labelFor } from '../config/events'

export const initialState = {
  events: {},
  buses: {},
  loading: true,
  error: null,
  connection: 'connecting',
}

// REST responses and WebSocket messages can arrive out of order, so an older copy never wins.
function mergeNewest(current, incoming) {
  const next = { ...current }
  for (const item of incoming) {
    const known = next[item.id]
    if (!known || Date.parse(item.updatedAt) >= Date.parse(known.updatedAt)) next[item.id] = item
  }
  return next
}

export function eventsReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return {
        ...state,
        loading: false,
        error: null,
        events: mergeNewest(state.events, action.events),
        buses: mergeNewest(state.buses, action.buses),
      }
    case 'loadFailed':
      return { ...state, loading: false, error: action.message }
    case 'eventReceived':
      return { ...state, events: mergeNewest(state.events, [action.event]) }
    case 'busReceived':
      return { ...state, buses: mergeNewest(state.buses, [action.bus]) }
    case 'connection':
      return { ...state, connection: action.status }
    default:
      return state
  }
}

export function selectQueue(events, { view = 'open', type = 'all', search = '' } = {}) {
  const term = search.trim().toLowerCase()
  const rank = (e) => LEVELS[e.level]?.rank ?? 99
  const newestFirst = (a, b) => Date.parse(b.detectedAt) - Date.parse(a.detectedAt)

  return Object.values(events)
    .filter((e) => isOpen(e) === (view === 'open'))
    .filter((e) => type === 'all' || e.type === type)
    .filter(
      (e) =>
        !term ||
        [e.line, e.busId, e.location?.label, labelFor(EVENT_TYPES, e.type)].some((v) =>
          String(v ?? '').toLowerCase().includes(term),
        ),
    )
    .sort((a, b) => (view === 'open' ? rank(a) - rank(b) || newestFirst(a, b) : newestFirst(a, b)))
}
