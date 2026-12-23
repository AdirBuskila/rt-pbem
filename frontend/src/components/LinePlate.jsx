// The bus line number, drawn like the yellow plate on an Israeli bus stop.
export default function LinePlate({ line, large = false }) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-sm bg-plate font-plate font-bold leading-none text-ink ${
        large ? 'h-16 min-w-20 px-3 text-5xl' : 'h-11 w-14 text-2xl'
      }`}
    >
      <span className="sr-only">Line </span>
      {line}
    </span>
  )
}
