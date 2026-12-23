export default function HomeScreen({ onEnter }) {
  return (
    <main className="flex min-h-dvh flex-col justify-center gap-8 bg-depot px-6 text-white lg:px-24">
      <h1 className="max-w-max rounded-sm bg-plate px-6 py-4 font-plate text-5xl font-bold leading-none text-ink lg:text-8xl">
        Hello Bus Project
      </h1>
      <p className="max-w-xl text-lg text-depot-soft">
        Cameras on the bus spot an event, and the control center sees it right away.
      </p>
      <button
        onClick={onEnter}
        className="self-start rounded-sm border-2 border-white px-6 py-3 text-lg font-semibold hover:bg-white hover:text-depot"
      >
        Open the control center
      </button>
    </main>
  )
}
