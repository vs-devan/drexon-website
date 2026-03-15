import { useEffect, useRef, useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const contentRef = useRef(null)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    const trimmed = email.trim()
    if (!trimmed) { setError('Please enter your email address.'); return }
    if (!EMAIL_RE.test(trimmed)) { setError('Please enter a valid email address.'); return }
    setSuccess('Thank you. We\u2019ll be in touch within 48 hours.')
    setEmail('')
  }

  return (
    <section className="py-[120px] text-center" id="contact">
      <div className="w-full max-w-[1200px] mx-auto px-6">
        <div ref={contentRef} className="reveal">
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] mb-4 leading-[1.15]">
            See Vanguard Operate in the Field.
          </h2>
          <p className="text-lg text-[#6B6B6B] mb-10 max-w-[700px] mx-auto text-balance">
            Request a live demonstration at a border terrain of your choice. Full operational conditions. Independent evaluation available.
          </p>

          <form onSubmit={handleSubmit} className="max-w-[520px] mx-auto mb-6" noValidate>
            <div className="flex gap-3 flex-wrap sm:flex-nowrap">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address"
                className="flex-1 min-w-0 font-body text-[15px] px-5 py-3 border-[1.5px] border-[rgba(0,0,0,0.08)] rounded bg-white text-[#1A1A1A] outline-none focus:border-[#C8A96E] transition-colors placeholder-[#aaa]"
              />
              <button
                type="submit"
                className="shrink-0 w-full sm:w-auto px-7 py-3 bg-[#1A1A1A] text-[#F8F8F6] border-[1.5px] border-[#1A1A1A] rounded text-sm font-medium hover:bg-[#333] hover:border-[#333] transition-all"
              >
                Request Field Demonstration
              </button>
            </div>
            {error && <p className="text-[13px] text-[#c0392b] mt-2 text-left" role="alert">{error}</p>}
            {success && <p className="text-[14px] font-medium text-[#C8A96E] mt-2 text-left" role="status">{success}</p>}
          </form>

          <p className="text-sm text-[#6B6B6B]">
            Or reach us directly at{' '}
            <a
              href="mailto:contact@drexonindustries.in"
              className="text-[#1A1A1A] font-medium border-b border-[rgba(0,0,0,0.08)] hover:border-[#C8A96E] transition-colors"
            >
              contact@drexonindustries.in
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
