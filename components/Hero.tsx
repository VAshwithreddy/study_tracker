import Link from "next/link"

export default function Hero() {
  return (
    <section className="text-center py-40">

      <h1 className="text-6xl font-bold mb-6">
        Daily Learning
        <span className="text-blue-500"> Streak Tracker</span>
      </h1>

      <p className="text-gray-400 max-w-xl mx-auto mb-10">
        Track your study consistency and build powerful learning habits.
      </p>

      <Link
        href="/dashboard"
        className="px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-500"
      >
        Open Dashboard
      </Link>

    </section>
  )
}