import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { openLiveSocket } from './liveSocket'

let sockets
beforeEach(() => {
  sockets = []
  vi.useFakeTimers()
  vi.stubGlobal('WebSocket', class {
    constructor() { sockets.push(this) }
    close() { this.onclose?.() }
  })
})
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })

const handlers = () => ({ onMessage: vi.fn(), onStatus: vi.fn(), onReconnect: vi.fn() })

it('reconnects after a drop and asks for the missed alerts', () => {
  const h = handlers()
  openLiveSocket('ws://x', h)
  sockets[0].onopen()
  expect(h.onReconnect).not.toHaveBeenCalled()
  sockets[0].onclose()
  expect(h.onStatus).toHaveBeenLastCalledWith('offline')
  vi.advanceTimersByTime(1000)
  sockets[1].onopen()
  expect(h.onReconnect).toHaveBeenCalledOnce()
  expect(h.onStatus).toHaveBeenLastCalledWith('live')
})

it('loads the alerts when the server only comes up after the page did', () => {
  const h = handlers()
  openLiveSocket('ws://x', h)
  sockets[0].onclose()
  vi.advanceTimersByTime(1000)
  sockets[1].onopen()
  expect(h.onReconnect).toHaveBeenCalledOnce()
})

it('stays closed once stopped', () => {
  const stop = openLiveSocket('ws://x', handlers())
  sockets[0].onopen()
  stop()
  vi.advanceTimersByTime(60000)
  expect(sockets).toHaveLength(1)
})

it('survives a message that is not JSON', () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  const h = handlers()
  openLiveSocket('ws://x', h)
  sockets[0].onmessage({ data: 'oops' })
  sockets[0].onmessage({ data: '{"type":"event.created"}' })
  expect(h.onMessage).toHaveBeenCalledOnce()
})
