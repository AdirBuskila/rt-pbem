const MAX_DELAY_MS = 15000

export const retryDelay = (attempt) => Math.min(1000 * 2 ** attempt, MAX_DELAY_MS)

// Opens a WebSocket that reconnects by itself. Returns a function that closes it for good.
export function openLiveSocket(url, { onMessage, onStatus, onReconnect }) {
  let socket
  let timer
  let attempt = 0
  let stopped = false
  let hadFailure = false

  const open = () => {
    onStatus('connecting')
    socket = new WebSocket(url)
    socket.onopen = () => {
      if (stopped) return
      // Also true when the server was down at page load and this is the first success.
      const recovered = hadFailure
      attempt = 0
      hadFailure = false
      onStatus('live')
      if (recovered) onReconnect()
    }
    socket.onmessage = ({ data }) => {
      if (stopped) return
      let message
      try {
        message = JSON.parse(data)
      } catch {
        console.warn('Ignored a live message that is not valid JSON')
        return
      }
      onMessage(message)
    }
    socket.onclose = () => {
      if (stopped) return
      hadFailure = true
      onStatus('offline')
      timer = setTimeout(open, retryDelay(attempt++))
    }
  }

  open()
  return () => {
    stopped = true
    clearTimeout(timer)
    socket.close()
  }
}
