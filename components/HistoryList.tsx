export default function HistoryList({ history }: any) {

  return (
    <div className="bg-gray-900 rounded-xl p-6">

      {history.length === 0 && (
        <p className="text-gray-400">
          No study history yet.
        </p>
      )}

      {history.map((date: string, index: number) => (

        <div
          key={index}
          className="border-b border-gray-800 py-3"
        >
          {date}
        </div>

      ))}

    </div>
  )
}