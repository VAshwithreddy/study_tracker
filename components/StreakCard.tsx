type Props = {
  title: string
  value: any
}

export default function StreakCard({ title, value }: Props) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl text-center">

      <h3 className="text-gray-400 mb-2">
        {title}
      </h3>

      <p className="text-3xl font-bold text-blue-500">
        {value}
      </p>

    </div>
  )
}