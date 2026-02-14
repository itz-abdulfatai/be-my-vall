interface StatsCardProps {
  title: string
  value: string | number
  icon?: string
}

export default function StatsCard({ title, value, icon }: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 border-2 border-pink-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</h3>
        {icon && <span className="text-xl sm:text-2xl">{icon}</span>}
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-gray-900">{value}</p>
    </div>
  )
}
