import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import radarImage from '../assets/radar.jpeg';

const capabilities = [
  {
    tag: "Sensor",
    title: "360° All-Weather Radar Detection",
    body: "A solid-state FMCW radar continuously scans the full perimeter, detecting personnel at up to 4 km, vehicles at up to 8 km, and micro-UAVs at up to 3 km using micro-Doppler signature analysis. The system tracks up to 64 simultaneous contacts and operates at full performance through rain, fog, dust storms, and zero-visibility monsoon conditions. When a contact is confirmed, the radar automatically cues the EO/IR camera within 500 milliseconds. No operator input required.",
  },
  {
    tag: "Optics",
    title: "4K EO and LWIR Thermal Fusion",
    body: "A dual-sensor PTZ camera, pairing a 4K high-definition optical unit with a long-wave infrared thermal imager, slews to radar-cued coordinates in under 500 ms at 100 degrees per second. The thermal channel delivers full-performance night vision and monsoon penetration independent of ambient light. The system acquires and holds lock on moving contacts autonomously.",
  },
  {
    tag: "AI",
    title: "On-Device Sovereign AI",
    body: "All machine learning inference executes on-device within Indian sovereign hardware. No data is transmitted to external servers. No foreign cloud. No internet dependency. The AI classifies each contact as personnel, vehicle, UAV, watercraft, or animal, achieving 92% or greater accuracy with a false alarm rate below 1 per tower per day. Every model, every weight, every inference cycle remains inside Indian jurisdiction.",
  },
  {
    tag: "Intelligence",
    title: "Behavioural Threat Analysis",
    body: "Detection is not enough. Vanguard's proprietary Behaviour Analysis Engine evaluates each confirmed contact against a threat profile: approach vector, dwell time, pattern-of-life deviation, and multi-contact coordination. Each contact is assigned a continuous threat score from 0 to 100%, triggering a tiered alert response without operator intervention.",
  },
  {
    tag: "Architecture",
    title: "Confidence-Tiered Alert Architecture",
    body: "Three tiers eliminate alert fatigue at scale. Contacts scoring below 70% are passively tracked, logged and monitored with no alert issued. Scores from 70 to 89% trigger a Confirmed Alert dispatched to the operator queue. Scores of 90% and above trigger Priority Escalation, with immediate QRF tasking and all assets activated. The duty operator sees only what demands attention.",
  },
  {
    tag: "Ops",
    title: "6-Item Alert Package Delivered in Under 3 Seconds",
    body: "Every confirmed alert is packaged automatically: a cropped target snapshot, 30-second pre-event video, 60-second post-event video, AI-generated behavioural summary, GPS coordinates with grid reference, and a cryptographic event reference ID for legal admissibility. From radar trigger to operator screen in under 3 seconds.",
  },
  {
    tag: "Scale",
    title: "Force Multiplication",
    body: "Conventional CCTV requires 1 operator per 4 cameras. Vanguard scales to 1 operator managing 30 to 50 towers simultaneously — a 12x reduction in manpower for equivalent coverage. One duty team. Thousands of kilometres.",
  },
  {
    tag: "Deployment",
    title: "Terrain-Agnostic. Fully Off-Grid.",
    body: "Solar-wind hybrid generation with a 72-hour LiFePO4 battery reserve. IP67 all-weather rated. Deployable in under 4 hours by a 3-person team with no permanent infrastructure, no trenching, and no external power connection required. Validated for Rajasthan desert, Punjab LoC, Bengal and Assam riverine sectors, northeast forest margins, and high-altitude LAC forward positions.",
  },
];

const specs = [
  ["Personnel Detection", "4 km"],
  ["Vehicle Detection", "8 km"],
  ["UAV Detection", "3 km (micro-Doppler)"],
  ["Simultaneous Tracks", "64 contacts"],
  ["Radar-Camera Cue", "Under 500 ms"],
  ["AI Accuracy", "95% or greater"],
  ["False Alarm Rate", "Under 2 per tower per day"],
  ["Alert Delivery", "Under 5 seconds"],
  ["Operator Scale", "1 to 30–50 towers"],
  ["Battery Reserve", "72 hours"],
  ["Deployment", "Under 4 hours, 3-person team"],
  ["IP Rating", "IP67"],
  ["Communications", "Self-forming MIMO encrypted mesh"],
  ["Data Sovereignty", "100% on-device, India"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.07 },
  }),
};

export default function VanguardPage() {
  return (
    <div style={{ background: "#080a0d", minHeight: "100vh", color: "#fff" }}>

      {/* ── HERO BANNER ── */}
      <div
        className="relative flex flex-col justify-end"
        style={{
          backgroundImage: `url(${radarImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pb-16 pt-32">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-white/50 hover:text-[#C8A96E] transition-colors mb-10"
            style={{ fontSize: 11, letterSpacing: "2px" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Drexon
          </Link>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp}
            className="font-mono uppercase tracking-widest text-[#C8A96E] mb-4"
            style={{ fontSize: 11, letterSpacing: "3px" }}
          >
            Product — Vanguard
          </motion.p>

          <motion.h1
            initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="font-hero text-[clamp(2.5rem,7vw,5.5rem)] leading-none tracking-tight text-white mb-5"
          >
            Vanguard
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="font-display text-xl text-white/70 mb-2"
          >
            Autonomous AI-Powered Surveillance Tower
          </motion.p>

          <motion.p
            initial="hidden" animate="visible" custom={3} variants={fadeUp}
            className="font-mono text-sm text-[#C8A96E]/80 tracking-widest uppercase"
          >
            Autonomous. Sovereign. Always on.
          </motion.p>
        </div>
      </div>

      {/* ── INTRO ── */}
      <div className="w-full max-w-[1200px] mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-[820px]"
        >
          <p className="font-body text-[17px] leading-[1.85] text-white/70 mb-6">
            Vanguard is India's first autonomous AI-powered border surveillance tower — a ground-up defence architecture designed to replace the passive, operator-dependent systems that currently leave thousands of kilometres of India's borders unmonitored at night, in monsoon, and at scale.
          </p>
          <p className="font-body text-[17px] leading-[1.85] text-white/70">
            Each Vanguard unit is a self-contained intelligence node. It detects, classifies, and behaviourally analyses threats without human intervention, then delivers a complete, actionable alert package to the duty operator in under 3 seconds. One operator. Fifty towers. Around the clock.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-white/5 my-20" />

        {/* ── CAPABILITY CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={idx * 0.5}
              variants={fadeUp}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                padding: "32px",
              }}
            >
              <span
                className="font-mono uppercase block mb-3"
                style={{ fontSize: 10, letterSpacing: "2px", color: "#C8A96E" }}
              >
                {cap.tag}
              </span>
              <h2 className="font-display text-lg text-white mb-4 leading-snug" style={{ fontWeight: 600 }}>
                {cap.title}
              </h2>
              <p className="font-body text-[14.5px] leading-[1.8] text-white/55">
                {cap.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── SPECS TABLE ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p
            className="font-mono uppercase mb-6"
            style={{ fontSize: 11, letterSpacing: "3px", color: "#C8A96E" }}
          >
            Technical Specifications
          </p>
          <div style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, overflow: "hidden" }}>
            {specs.map(([param, value], idx) => (
              <div
                key={idx}
                className="flex justify-between items-center gap-4"
                style={{
                  padding: "14px 24px",
                  borderBottom: idx < specs.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  background: idx % 2 === 0 ? "rgba(255,255,255,0.015)" : "transparent",
                }}
              >
                <span className="font-mono text-white/40" style={{ fontSize: 12 }}>{param}</span>
                <span className="font-mono text-white font-medium text-right" style={{ fontSize: 13 }}>{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── BOTTOM CTA ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-24 flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <Link
            to="/#contact"
            onClick={() => setTimeout(() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100)}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C8A96E] text-[#080a0d] text-sm font-bold tracking-wide rounded hover:bg-white transition-colors"
          >
            Request Briefing
          </Link>
          <Link
            to="/"
            className="font-mono text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest"
            style={{ fontSize: 11 }}
          >
            ← Back to Drexon
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
