import { useState } from 'react'
import { EVENT_TYPES, STATUSES, labelFor } from '../config/events'
import { clockTime, percent, timeAgo } from '../config/format'
import CameraFrame from './CameraFrame'
import LevelTag from './LevelTag'
import LinePlate from './LinePlate'

const ACTIONS = {
  new: [
    ['acknowledged', 'Acknowledge'],
    ['false_alarm', 'Mark as false alarm'],
  ],
  acknowledged: [
    ['resolved', 'Resolve'],
    ['false_alarm', 'Mark as false alarm'],
  ],
  resolved: [['acknowledged', 'Reopen']],
  false_alarm: [['acknowledged', 'Reopen']],
}

export default function EventDetail({ event, now, onBack, onSetStatus }) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const change = async (status) => {
    setSaving(true)
    setError(null)
    try {
      await onSetStatus(event.id, status)
    } catch (e) {
      setError(`The status was not saved (${e.message}). Try again.`)
    } finally {
      setSaving(false)
    }
  }

  const facts = [
    ['Status', labelFor(STATUSES, event.status)],
    ['Detected', `${clockTime(event.detectedAt)}, ${timeAgo(event.detectedAt, now)}`],
    ['Location', event.location?.label ?? 'Unknown'],
    ['Bus', event.busId],
    ['AI confidence', percent(event.confidence)],
  ]

  return (
    <article className="mx-auto max-w-5xl space-y-6 p-4 lg:p-8">
      <button onClick={onBack} className="py-2 font-semibold underline lg:hidden">
        Back to alerts
      </button>
      <div className="flex items-center gap-4">
        <LinePlate line={event.line} large />
        <div>
          <h2 className="text-2xl font-semibold leading-tight lg:text-3xl">{labelFor(EVENT_TYPES, event.type)}</h2>
          <div className="mt-1.5">
            <LevelTag level={event.level} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_16rem]">
        <CameraFrame event={event} />
        <div className="space-y-6">
          <dl className="grid grid-cols-2 gap-4 xl:grid-cols-1">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-2">
            {(ACTIONS[event.status] ?? []).map(([status, label], i) => (
              <button
                key={status}
                disabled={saving}
                onClick={() => change(status)}
                className={`rounded-sm px-4 py-3 font-semibold disabled:opacity-60 ${
                  i === 0 ? 'bg-depot text-white hover:bg-depot/90' : 'border border-muted hover:bg-white'
                }`}
              >
                {label}
              </button>
            ))}
            {error && (
              <p role="alert" className="text-critical">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
