import axios from 'axios'
import { openLiveSocket } from './liveSocket'

// Talks to the Express server. The contract is written down in docs/API.md.
export function createHttpBackend(baseURL) {
  const http = axios.create({ baseURL, timeout: 10000 })

  return {
    listEvents: async () => (await http.get('/api/events')).data,
    listBuses: async () => {
      try {
        return (await http.get('/api/buses')).data
      } catch (error) {
        // The server does not have this route yet. The alerts must still load without it.
        if (error.response?.status === 404) return []
        throw error
      }
    },
    updateEventStatus: async (id, status) =>
      (await http.patch(`/api/events/${encodeURIComponent(id)}`, { status })).data,
    connect: (handlers) => openLiveSocket(baseURL, handlers),
  }
}
