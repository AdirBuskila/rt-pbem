import axios from 'axios'
import { openLiveSocket } from './liveSocket'

// Talks to the Express server. The contract is written down in docs/API.md.
export function createHttpBackend(baseURL) {
  const http = axios.create({ baseURL, timeout: 10000 })
  const socketUrl = `${baseURL.replace(/^http/, 'ws').replace(/\/$/, '')}/ws/events`

  return {
    listEvents: async () => (await http.get('/api/events')).data,
    listBuses: async () => (await http.get('/api/buses')).data,
    updateEventStatus: async (id, status) =>
      (await http.patch(`/api/events/${encodeURIComponent(id)}`, { status })).data,
    connect: (handlers) => openLiveSocket(socketUrl, handlers),
  }
}
