import { useMemo, useState } from 'react'
import { EVENT_TYPES, STATUSES, labelFor } from '../config/events'
import { timeAgo } from '../config/format'
import { selectQueue } from '../state/eventsReducer'
import LevelTag from './LevelTag'
import LinePlate from './LinePlate'

export default function EventQueue({ events, loading, failed, now, selectedId, onSelect }) {
  const [view, setView] = useState('open')
  const [type, setType] = useState('all')
  const [search, setSearch] = useState('')
  const queue = useMemo(() => selectQueue(events, { view, type, search }), [events, view, type, search])
  const filtered = type !== 'all' || search.trim() !== ''

  return (
    <section aria-label="Alerts" className="flex h-full flex-col border-r border-line bg-white">
      <div className="space-y-3 border-b border-line p-4">
        <div className="grid grid-cols-2 rounded-sm bg-ground p-1">
          {['open', 'closed'].map((name) => (
            <button
              key={name}
              aria-pressed={view === name}
              onClick={() => setView(name)}
              className={`rounded-xs py-2 font-semibold ${view === name ? 'bg-depot text-white' : 'text-muted'}`}
            >
              {name === 'open' ? 'Open' : 'Closed'}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="search"
            aria-label="Search alerts"
            placeholder="Line, bus or place"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-0 flex-1 rounded-sm border border-line px-3 py-2 placeholder:text-muted"
          />
          <select
            aria-label="Event type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-40 rounded-sm border border-line bg-white px-2 py-2"
          >
            <option value="all">All types</option>
            {Object.entries(EVENT_TYPES).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {queue.length === 0 ? (
        <p className="p-6 text-muted">
          {loading
            ? 'Loading alerts'
            : failed
              ? 'Alerts are unavailable until the server responds.'
            : filtered
              ? 'No alerts match. Clear the search or choose all types.'
              : view === 'open'
                ? 'No open alerts. New ones appear here as soon as a camera detects them.'
                : 'No closed alerts yet.'}
        </p>
      ) : (
        <ul className="min-h-0 flex-1 overflow-y-auto">
          {queue.map((event) => (
            <li key={event.id} className="border-b border-line">
              <button
                aria-current={event.id === selectedId || undefined}
                onClick={() => onSelect(event.id)}
                className={`flex w-full items-center gap-4 px-4 py-3 text-left -outline-offset-3 ${
                  event.id === selectedId ? 'bg-ground' : 'hover:bg-ground/50'
                }`}
              >
                <LinePlate line={event.line} />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate ${event.status === 'new' ? 'font-semibold' : ''}`}>
                    {labelFor(EVENT_TYPES, event.type)}
                  </span>
                  <span className="block truncate text-sm text-muted">
                    {[timeAgo(event.detectedAt, now), event.location?.label].filter(Boolean).join(', ')}
                  </span>
                </span>
                <span className="flex flex-col items-end gap-1 text-sm">
                  <LevelTag level={event.level} />
                  <span className="text-muted">{labelFor(STATUSES, event.status)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
