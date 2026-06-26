import { useScrollAnimation, useCounter } from '../hooks/useScrollAnimation.js'

export default function StatCounter({ value, suffix = '', label, icon }) {
  const { ref, isVisible } = useScrollAnimation(0.3)
  const count = useCounter(value, 2000, isVisible)

  return (
    <div ref={ref} className="stat-card">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-4xl font-extrabold text-[#006B3F] mb-1">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </div>
  )
}
