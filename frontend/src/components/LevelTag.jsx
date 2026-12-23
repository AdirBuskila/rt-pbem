import { LEVELS, labelFor } from '../config/events'

const STYLES = {
  critical: 'bg-critical text-white',
  warning: 'text-warning ring-1 ring-inset ring-warning',
  info: 'text-info ring-1 ring-inset ring-info',
}

export default function LevelTag({ level }) {
  return (
    <span className={`rounded-xs px-1.5 py-0.5 text-sm font-semibold ${STYLES[level] ?? STYLES.info}`}>
      {labelFor(LEVELS, level)}
    </span>
  )
}
