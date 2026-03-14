import { useEffect, useRef } from 'react'

export default function About() {
  const contentRef = useRef(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el) } },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-[120px] border-b border-[rgba(0,0,0,0.08)]" id="about">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div ref={contentRef} className="reveal">
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] mb-6 leading-[1.15]">
            Drexon Industries
          </h2>
          <div className="text-[1.05rem] leading-[1.8] text-[#444] max-w-[800px] mb-12 flex flex-col gap-4 text-justify">
            <p>
              Founded at IIT Madras, Drexon Industries is working to build India’s indigenous defense technology stack from the ground up. We believe that true sovereign defense capability cannot rely on imported black-box systems. It must be designed, built, and fully understood by Indian engineers. Our team brings together experience in radar systems engineering, embedded AI, distributed systems, and tactical communications.
            </p>
            <p>
              We focus on building technologies that are suited for Indian terrain, Indian operational needs, and the realities of defense procurement in India. From the AESA radar architecture behind Vanguard to the offline-first battlefield OS in NOCX, every system we develop is designed to operate reliably at the edge where connectivity is limited, environments are harsh, and reliability is critical.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-[rgba(0,0,0,0.08)] shrink-0" />
            <div>
              <p className="font-serif italic text-[20px] mb-1">Divyakumar Patel</p>
              <p className="text-[14px] text-[#6B6B6B] font-mono tracking-tight">Founder &amp; CEO, Drexon Industries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
