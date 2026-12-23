import { useCallback, useEffect, useReducer } from 'react'
import { backend } from '../api'
import { eventsReducer, initialState } from './eventsReducer'

export function useLiveEvents() {
  const [state, dispatch] = useReducer(eventsReducer, initialState)

  const load = useCallback(async () => {
    try {
      const [events, buses] = await Promise.all([backend.listEvents(), backend.listBuses()])
      dispatch({ type: 'loaded', events, buses })
    } catch (error) {
      dispatch({ type: 'loadFailed', message: error.message })
    }
  }, [])

  useEffect(() => {
    load()
    return backend.connect({
      onMessage: ({ type, data }) => {
        if (type === 'event.created' || type === 'event.updated') {
          dispatch({ type: 'eventReceived', event: data })
        } else if (type === 'bus.updated') {
          dispatch({ type: 'busReceived', bus: data })
        }
      },
      onStatus: (status) => dispatch({ type: 'connection', status }),
      // Alerts raised while we were offline were never pushed to us, so fetch them.
      onReconnect: load,
    })
  }, [load])

  const setStatus = useCallback(async (id, status) => {
    dispatch({ type: 'eventReceived', event: await backend.updateEventStatus(id, status) })
  }, [])

  return { ...state, reload: load, setStatus }
}
