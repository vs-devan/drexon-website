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
              We exist because true defence sovereignty cannot be purchased. It must be built from first principles, by engineers who understand the terrain, the threat, and the operational realities of the Indian military.
            </p>
            <p>
              Drexon Industries is developing India's indigenous defence technology stack: from the radar array to the battlefield operating system. Every line of code, every signal processing algorithm, every hardware architecture is designed, owned, and fully understood by Indian engineers. No black boxes. No foreign dependencies. No cloud keys held overseas.
            </p>
            <p>
              Our founding team brings deep expertise across radar systems engineering, embedded AI, distributed mesh networking, and tactical communications: built through years of working at the boundary of what Indian engineering can achieve.
            </p>
            <p>
              We focus on the problems that matter at the edge: where connectivity fails, environments are unforgiving, and the cost of system failure is measured in lives. Every product we ship is designed to operate with absolute reliability in those conditions — not in ideal lab environments.
            </p>
            <p>
              From the Multi-sensor fusion and radar architecture powering Vanguard to the offline-first battlefield operating system at the core of NOCX, our systems are built to function when everything else stops working.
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
