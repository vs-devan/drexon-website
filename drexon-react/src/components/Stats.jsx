import React, { useEffect, useRef } from 'react'

const stats = [
  { title: 'India-Built', desc: 'Founded at IIT Madras by engineers who believe true defence capability must be designed and built in India.' },
  { title: 'Sovereign Intelligence', desc: 'AI that runs on Indian hardware, in Indian jurisdiction, without ever touching a foreign server.' },
  { title: 'Reliable at the Edge', desc: "Systems designed for the realities of Indian terrain, Indian operations, and Indian threat environments." },
]

export default function Stats() {
  const gridRef = useRef(null)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el) } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-16 border-b border-[rgba(0,0,0,0.08)]" id="products">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div
          ref={gridRef}
          className="reveal grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch"
        >
          {stats.map((s, i) => (
            <React.Fragment key={s.title}>
              <div className="text-center py-6 px-4 md:px-8 flex flex-col justify-start pt-8">
                <h3 className="font-display text-[28px] mb-2 whitespace-nowrap">{s.title}</h3>
                <p className="text-base text-[#6B6B6B] leading-[1.5]">{s.desc}</p>
              </div>
              {i < stats.length - 1 && (
                <div className="hidden md:flex flex-col justify-center">
                  <div className="w-px h-16 bg-[rgba(0,0,0,0.08)] mx-auto" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
