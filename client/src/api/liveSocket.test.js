import { beforeEach, expect, it, vi } from 'vitest'
import { openLiveSocket } from './liveSocket'

const fake = vi.hoisted(() => ({ listeners: {}, socket: {} }))
vi.mock('socket.io-client', () => ({ io: () => fake.socket }))

const receive = (name, data) => fake.listeners[name](data)

let handlers
beforeEach(() => {
  fake.listeners = {}
  fake.socket = {
    on: (name, listener) => { fake.listeners[name] = listener },
    connect: vi.fn(),
    disconnect: vi.fn(() => receive('disconnect', 'io client disconnect')),
  }
  handlers = { onEvent: vi.fn(), onBus: vi.fn(), onStatus: vi.fn(), onConnect: vi.fn() }
})

it('passes on new events, updated events and buses', () => {
  openLiveSocket('http://x', handlers)
  receive('event:new', { id: 'a', status: 'new' })
  receive('event:updated', { id: 'a', status: 'resolved' })
  receive('bus:updated', { id: '71-318' })
  expect(handlers.onEvent.mock.calls).toEqual([[{ id: 'a', status: 'new' }], [{ id: 'a', status: 'resolved' }]])
  expect(handlers.onBus).toHaveBeenCalledExactlyOnceWith({ id: '71-318' })
})

it('asks for the missed alerts on every connect', () => {
  openLiveSocket('http://x', handlers)
  receive('connect')
  receive('disconnect', 'transport close')
  expect(handlers.onStatus).toHaveBeenLastCalledWith('offline')
  receive('connect')
  expect(handlers.onStatus).toHaveBeenLastCalledWith('live')
  expect(handlers.onConnect).toHaveBeenCalledTimes(2)
  expect(fake.socket.connect).not.toHaveBeenCalled()
})

it('reconnects when the server closes the connection on purpose', () => {
  openLiveSocket('http://x', handlers)
  receive('disconnect', 'io server disconnect')
  expect(fake.socket.connect).toHaveBeenCalledOnce()
})

it('stays closed once stopped', () => {
  const stop = openLiveSocket('http://x', handlers)
  receive('connect')
  stop()
  expect(fake.socket.disconnect).toHaveBeenCalledOnce()
  expect(fake.socket.connect).not.toHaveBeenCalled()
  expect(handlers.onStatus).toHaveBeenLastCalledWith('live')
})
