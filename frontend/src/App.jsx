import { useEffect, useState } from 'react'
import { usingMocks } from './api'
import BusStrip from './components/BusStrip'
import EventDetail from './components/EventDetail'
import EventQueue from './components/EventQueue'
import Header from './components/Header'
import { isOpen } from './config/events'
import { useLiveEvents } from './state/useLiveEvents'

export default function App() {
  const { events, buses, loading, error, connection, reload, setStatus } = useLiveEvents()
  const [selectedId, setSelectedId] = useState(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000)
    return () => clearInterval(timer)
  }, [])

  const selected = events[selectedId]
  const all = Object.values(events)
  const unhandledCritical = all.filter((e) => e.status === 'new' && e.level === 'critical').length

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh">
      <Header
        connection={connection}
        demo={usingMocks}
        openCount={all.filter(isOpen).length}
        unhandledCritical={unhandledCritical}
      />
      {error && (
        <div role="alert" className="flex flex-wrap items-center gap-3 bg-critical px-4 py-2 text-white lg:px-6">
          <p>Could not load alerts from the server ({error}). Check that the backend is running.</p>
          <button onClick={reload} className="rounded-sm border border-white px-3 py-1 font-semibold">
            Try again
          </button>
        </div>
      )}
      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[26rem_1fr]">
        <div className={`min-h-0 ${selected ? 'hidden lg:block' : ''}`}>
          <EventQueue
            events={events}
            loading={loading}
            failed={Boolean(error)}
            now={now}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
        <div className={`min-h-0 overflow-y-auto ${selected ? '' : 'hidden lg:block'}`}>
          {selected ? (
            <EventDetail
              key={selected.id}
              event={selected}
              now={now}
              onBack={() => setSelectedId(null)}
              onSetStatus={setStatus}
            />
          ) : (
            <p className="p-10 text-lg text-muted">Select an alert to see the camera view and respond.</p>
          )}
        </div>
      </main>
      <BusStrip buses={buses} />
    </div>
  )
}
