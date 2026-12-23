const CONNECTION = {
  live: { text: 'Live', dot: 'bg-[#5fe0a0]' },
  connecting: { text: 'Connecting', dot: 'bg-plate' },
  offline: { text: 'Connection lost, retrying', dot: 'bg-[#ff8a80]' },
}

export default function Header({ connection, demo, openCount, unhandledCritical }) {
  const { text, dot } = CONNECTION[connection]
  return (
    <header className="flex flex-wrap items-center gap-x-6 gap-y-1 bg-depot px-4 py-3 text-white lg:px-6">
      <h1 className="text-lg font-semibold">Bus events control center</h1>
      <p aria-live="polite" className="text-depot-soft">
        {openCount} open
        {unhandledCritical > 0 && (
          <strong className="font-semibold text-white">, {unhandledCritical} critical waiting</strong>
        )}
      </p>
      <div className="ml-auto flex items-center gap-4">
        {demo && <span className="rounded-sm bg-plate px-2 py-0.5 text-sm font-semibold text-ink">Demo data</span>}
        <span role="status" className="flex items-center gap-2">
          <span className={`size-2.5 rounded-full ${dot}`} />
          {text}
        </span>
      </div>
    </header>
  )
}
