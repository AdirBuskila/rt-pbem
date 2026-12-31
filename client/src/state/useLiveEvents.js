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
      onEvent: (event) => dispatch({ type: 'eventReceived', event }),
      onBus: (bus) => dispatch({ type: 'busReceived', bus }),
      onStatus: (status) => dispatch({ type: 'connection', status }),
      // Alerts raised while we were not connected were never pushed to us, so fetch them.
      onConnect: load,
    })
  }, [load])

  const setStatus = useCallback(async (id, status) => {
    dispatch({ type: 'eventReceived', event: await backend.updateEventStatus(id, status) })
  }, [])

  return { ...state, reload: load, setStatus }
}
