import { describe, expect, it } from 'vitest'
import { eventsReducer, initialState, selectQueue } from './eventsReducer'

const event = (over) => ({
  id: 'a', type: 'violence', level: 'info', status: 'new', line: '26', busId: '71-318',
  location: { label: 'Holon' }, detectedAt: '2026-12-23T10:00:00Z', updatedAt: '2026-12-23T10:00:00Z', ...over,
})
const ids = (list) => list.map((e) => e.id)

describe('eventsReducer', () => {
  it('ignores an older copy of an event that arrives late', () => {
    const newer = event({ status: 'resolved', updatedAt: '2026-12-23T10:05:00Z' })
    const state = eventsReducer(initialState, { type: 'eventReceived', event: newer })
    expect(eventsReducer(state, { type: 'eventReceived', event: event() }).events.a.status).toBe('resolved')
    expect(eventsReducer(state, { type: 'loaded', events: [event()], buses: [] }).events.a.status).toBe('resolved')
  })

  it('keeps events pushed live while the first load was in flight', () => {
    const live = eventsReducer(initialState, { type: 'eventReceived', event: event({ id: 'live' }) })
    const loaded = eventsReducer(live, { type: 'loaded', events: [event()], buses: [] })
    expect(Object.keys(loaded.events).sort()).toEqual(['a', 'live'])
  })
})

describe('selectQueue', () => {
  const events = Object.fromEntries(
    [
      event({ id: 'info-new', detectedAt: '2026-12-23T11:00:00Z' }),
      event({ id: 'crit-old', level: 'critical', type: 'smoke_fire', line: '3' }),
      event({ id: 'crit-new', level: 'critical', detectedAt: '2026-12-23T10:30:00Z', status: 'acknowledged' }),
      event({ id: 'done', status: 'false_alarm' }),
    ].map((e) => [e.id, e]),
  )

  it('puts the most severe first, then the newest', () => {
    expect(ids(selectQueue(events))).toEqual(['crit-new', 'crit-old', 'info-new'])
  })
  it('separates closed alerts', () => {
    expect(ids(selectQueue(events, { view: 'closed' }))).toEqual(['done'])
  })
  it('filters by type and by search text', () => {
    expect(ids(selectQueue(events, { type: 'smoke_fire' }))).toEqual(['crit-old'])
    expect(ids(selectQueue(events, { search: ' SMOKE ' }))).toEqual(['crit-old'])
  })
})
