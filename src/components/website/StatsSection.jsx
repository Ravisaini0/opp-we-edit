import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 150, suffix:'+', label:'Projects Done', icon:'🎯' },
  { value: 50, suffix:'+', label:'Happy Clients', icon:'😊' },
  { value: 3, suffix:'+', label:'Years Experience', icon:'⭐' },
  { value: 100, suffix:'%', label:'Quality Work', icon:'✅' },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = target / 50
        const timer = setInterval(() => {
          start += step
          if (start >= target) { setCount(target); clearInterval(timer) }
          else setCount(Math.floor(start))
        }, 30)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-[#F5C518]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-black text-4xl font-black" style={{fontFamily:'Bebas Neue',letterSpacing:'1px'}}>
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-black/70 font-semibold text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
