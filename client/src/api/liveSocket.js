import { io } from 'socket.io-client'

// Opens a Socket.IO connection that reconnects by itself. Returns a function that closes it for good.
export function openLiveSocket(url, { onEvent, onBus, onStatus, onConnect }) {
  const socket = io(url, { reconnectionDelayMax: 15000 })

  onStatus('connecting')
  socket.on('connect', () => {
    onStatus('live')
    onConnect()
  })
  socket.on('connect_error', () => onStatus('offline'))
  socket.on('disconnect', (reason) => {
    if (reason === 'io client disconnect') return // we closed it ourselves
    onStatus('offline')
    // The one case where Socket.IO does not retry by itself: the server closed the connection on purpose.
    if (reason === 'io server disconnect') socket.connect()
  })

  socket.on('event:new', onEvent)
  socket.on('event:updated', onEvent)
  socket.on('bus:updated', onBus)

  return () => socket.disconnect()
}
