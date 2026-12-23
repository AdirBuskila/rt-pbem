export default function BusStrip({ buses }) {
  const list = Object.values(buses).sort((a, b) => a.line.localeCompare(b.line, 'en', { numeric: true }))
  if (list.length === 0) return null

  return (
    <section aria-label="Bus status" className="border-t border-line bg-white">
      <ul className="flex overflow-x-auto" tabIndex={0}>
        {list.map((bus) => {
          const camerasDown = bus.camerasOnline < bus.camerasTotal
          return (
            <li key={bus.id} className="flex shrink-0 items-center gap-3 border-r border-line px-4 py-2.5">
              <span className="font-plate text-xl font-bold">{bus.line}</span>
              <span className="text-sm leading-tight">
                <span className="block text-muted">Bus {bus.id}</span>
                <span className={!bus.online || camerasDown ? 'font-semibold text-critical' : ''}>
                  {bus.online ? `${bus.camerasOnline} of ${bus.camerasTotal} cameras` : 'Offline'}
                </span>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
