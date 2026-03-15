import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import nocsImage from '../assets/NOCS.png'

const capabilities = [
  { tag: 'Network', title: 'Cryptographic Distributed Mesh', body: 'NOCX operates over a self-forming, frequency-agile encrypted mesh network with no fixed nodes, no central server, and no cloud key held abroad. The network is self-healing. If a node goes down, traffic re-routes automatically. If a sector is jammed, the mesh adapts. Every transmission is end-to-end cryptographically authenticated.' },
  { tag: 'Data', title: 'Common Operational Data Model', body: 'All sensor feeds including Vanguard radar tracks, UAV video, ground sensor alerts, maritime AIS data, and tactical unit positions are normalised into a single Common Operational Data Model. Every asset in the network sees the same picture, updated in real time.' },
  { tag: 'Fusion', title: 'Multi-Domain Fusion Engine', body: 'The NOCX Fusion Engine correlates data across domains simultaneously. A radar track from a Vanguard tower, a UAV visual confirmation, a ground sensor vibration signature, and a satellite pass are fused into a single contact track with a unified threat assessment.' },
  { tag: 'AI', title: 'AI Course of Action Engine', body: 'When a Priority Escalation fires, NOCX generates a Course of Action recommendation in under 60 seconds, drawing on terrain data, asset availability, historical pattern-of-life, and current threat assessment. The COA is a recommendation, not a command.' },
  { tag: 'Comms', title: '60% Voice Traffic Reduction', body: 'By surfacing the right information to the right commander at the right time, formatted, fused, and prioritised, NOCX eliminates radio coordination overhead. Field data from integrated trials indicates a sustained reduction in voice traffic exceeding 60%.' },
  { tag: 'Platform', title: 'Tri-Service Unified Platform', body: 'NOCX is a tri-service architecture, one common platform for ground commanders, air assets, and maritime units operating in the same theatre. Integration APIs are published and open to qualified Indian defence integrators.' },
  { tag: 'Upgrade', title: 'The NOCX Upgrade Pathway', body: 'Every Vanguard tower deployed today is a NOCX node in waiting. The upgrade is a firmware deployment, executed remotely, validated cryptographically, and operationally live within the maintenance window. No new towers. No new budget line. No delay.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut', delay: i * 0.07 } }),
}

export default function NOCXPage() {
  return (
    <div style={{ background: '#080a0d', minHeight: '100vh', color: '#fff' }}>
      <div className='relative flex flex-col justify-end' style={{ backgroundImage: `url(${nocsImage})`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '60vh' }}>
        <div className='absolute inset-0 bg-black/80' />
        <div className='relative z-10 w-full max-w-[1200px] mx-auto px-6 pb-16 pt-32'>
          <Link to='/' className='inline-flex items-center gap-2 font-mono uppercase text-white/50 hover:text-[#C8A96E] transition-colors mb-10' style={{ fontSize: 11, letterSpacing: '2px' }}>
            <svg width='14' height='14' viewBox='0 0 14 14' fill='none'><path d='M9 2L4 7l5 5' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/></svg>
            Back to Drexon
          </Link>
          <motion.p initial='hidden' animate='visible' variants={fadeUp} className='font-mono uppercase text-[#C8A96E] mb-4' style={{ fontSize: 11, letterSpacing: '3px' }}>Product - NOCX</motion.p>
          <motion.h1 initial='hidden' animate='visible' custom={1} variants={fadeUp} className='font-hero text-[clamp(2.5rem,7vw,5.5rem)] leading-none tracking-tight text-white mb-5'>NOCX</motion.h1>
          <motion.p initial='hidden' animate='visible' custom={2} variants={fadeUp} className='font-display text-xl text-white/70 mb-2'>Neural Operation and Command Exchange</motion.p>
          <motion.p initial='hidden' animate='visible' custom={3} variants={fadeUp} className='font-mono text-sm text-[#C8A96E]/80 uppercase tracking-widest'>Every domain. One picture. No cloud.</motion.p>
        </div>
      </div>
      <div className='w-full max-w-[1200px] mx-auto px-6 py-20'>
        <motion.div initial='hidden' whileInView='visible' viewport={{ once: true }} variants={fadeUp} className='max-w-[820px]'>
          <p className='font-body text-[17px] leading-[1.85] text-white/70 mb-6'>NOCX is the multi-domain command and coordination platform that transforms a network of Vanguard towers into a unified national surveillance and decision-support architecture. Where Vanguard is the sensor, NOCX is the nervous system.</p>
          <p className='font-body text-[17px] leading-[1.85] text-white/70'>Every Vanguard unit ever deployed upgrades to NOCX via a firmware push. No hardware replacement. No new procurement cycle. The transition from tower-level surveillance to tri-service multi-domain command is a software event.</p>
        </motion.div>
        <div className='h-px bg-white/5 my-20' />
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-24'>
          {capabilities.map((cap, idx) => (
            <motion.div key={idx} initial='hidden' whileInView='visible' viewport={{ once: true, margin: '-60px' }} custom={idx * 0.5} variants={fadeUp} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '32px' }}>
              <span className='font-mono uppercase block mb-3' style={{ fontSize: 10, letterSpacing: '2px', color: '#C8A96E' }}>{cap.tag}</span>
              <h2 className='font-display text-lg text-white mb-4 leading-snug' style={{ fontWeight: 600 }}>{cap.title}</h2>
              <p className='font-body text-[14.5px] leading-[1.8] text-white/55'>{cap.body}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial='hidden' whileInView='visible' viewport={{ once: true }} variants={fadeUp} className='flex flex-col sm:flex-row items-start sm:items-center gap-6'>
          <a href='/#contact' className='inline-flex items-center gap-2 px-8 py-4 bg-[#C8A96E] text-[#080a0d] text-sm font-bold tracking-wide rounded hover:bg-white transition-colors'>Request Briefing</a>
          <Link to='/' className='font-mono text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest' style={{ fontSize: 11 }}>Back to Drexon</Link>
        </motion.div>
      </div>
    </div>
  )
}