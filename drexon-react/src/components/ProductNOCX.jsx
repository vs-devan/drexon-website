import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const capabilities = [
  {
    title: "Vanguard Tower",
    desc: "A smart, autonomous observation and networking tower that forms the physical anchor and force multiplier of the NOCX mesh."
  },
  {
    title: "Distributed Mesh Backbone",
    desc: "Tactical networking over MANET, allowing radars to talk to drones and commanders to see one coherent picture without cloud dependency."
  },
  {
    title: "Dual-Key Lethal Auth",
    desc: "Mandatory dual-confirmation protocol for all kinetic responses to ensure human judgment anchors the loop."
  }
];

const MeshNetworkSVG = () => {
  return (
    <svg
      className="w-full max-w-[580px] mx-auto drop-shadow-2xl"
      viewBox="0 0 620 540"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NOCX OS Mesh Network Visualization"
    >
      <defs>
        <linearGradient id="glowPulse" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C8A96E" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id="radarPing" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#C8A96E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Decorative Grid Background */}
      <g stroke="rgba(255,255,255,0.03)" strokeWidth="1">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 50 + 20} x2="620" y2={i * 50 + 20} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 50 + 10} y1="0" x2={i * 50 + 10} y2="540" />
        ))}
      </g>

      {/* Connection Links — spread out asymmetrically */}
      <g stroke="#C8A96E" strokeWidth="1.5" strokeOpacity="0.3" fill="none">
        {/* Core to outer nodes */}
        <line x1="290" y1="260" x2="75" y2="110" />
        <line x1="290" y1="260" x2="480" y2="85" />
        <line x1="290" y1="260" x2="55" y2="390" />
        <line x1="290" y1="260" x2="520" y2="420" />
        <line x1="290" y1="260" x2="560" y2="220" />
        <line x1="290" y1="260" x2="165" y2="470" />
        {/* Cross-links between outer nodes */}
        <line x1="75" y1="110" x2="480" y2="85" strokeDasharray="4 4" opacity="0.4" />
        <line x1="55" y1="390" x2="165" y2="470" strokeDasharray="4 4" opacity="0.4" />
        <line x1="520" y1="420" x2="560" y2="220" strokeDasharray="4 4" opacity="0.4" />
        <line x1="75" y1="110" x2="55" y2="390" strokeDasharray="3 5" opacity="0.25" />
        <line x1="480" y1="85" x2="560" y2="220" strokeDasharray="3 5" opacity="0.25" />
      </g>

      {/* Flowing Data Particles along Links */}
      <g>
        {[
          { path: "M290 260 L75 110", delay: 0 },
          { path: "M290 260 L480 85", delay: 0.5 },
          { path: "M290 260 L55 390", delay: 1 },
          { path: "M290 260 L520 420", delay: 1.5 },
          { path: "M290 260 L560 220", delay: 0.7 },
          { path: "M290 260 L165 470", delay: 1.2 },
          { path: "M75 110 L290 260", delay: 0.3 },
          { path: "M520 420 L290 260", delay: 0.8 },
        ].map((line, idx) => (
          <motion.path
            key={`data-${idx}`}
            d={line.path}
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 1],
              opacity: [0, 1, 0],
              pathOffset: [0, 0, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 0.5,
              delay: line.delay,
              ease: "linear"
            }}
          />
        ))}
      </g>

      {/* Nodes — spread unevenly */}

      {/* Node 1: Drone/UAV (Top Left, far out) */}
      <g transform="translate(75, 110)">
        <motion.circle
          r="25" fill="none" stroke="#C8A96E" strokeOpacity="0.5"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle r="8" fill="#FFF" />
        <text x="0" y="-16" textAnchor="middle" fill="#888" fontSize="10" fontFamily="DM Mono">UAV FEED</text>
      </g>

      {/* Node 2: Command (Top Right, pushed far) */}
      <g transform="translate(480, 85)">
        <circle r="10" fill="#FFF" />
        <circle r="14" fill="none" stroke="#FFF" strokeWidth="1" strokeDasharray="2 2" />
        <text x="0" y="-20" textAnchor="middle" fill="#888" fontSize="10" fontFamily="DM Mono">HQ C2</text>
      </g>

      {/* Node 3: Ground Sensor (Left, low) */}
      <g transform="translate(55, 390)">
        <rect x="-8" y="-8" width="16" height="16" fill="#FFF" rx="2" />
        <text x="0" y="24" textAnchor="middle" fill="#888" fontSize="10" fontFamily="DM Mono">EO/IR SENSOR</text>
      </g>

      {/* Node 4: Tactical Unit (Bottom Right, far) */}
      <g transform="translate(520, 420)">
        <circle r="8" fill="#FFF" />
        <circle cx="-12" cy="0" r="3" fill="#888" />
        <circle cx="12" cy="0" r="3" fill="#888" />
        <text x="0" y="20" textAnchor="middle" fill="#888" fontSize="10" fontFamily="DM Mono">TACTICAL UNIT</text>
      </g>

      {/* Node 5: Relay (Far Right, mid-height) */}
      <g transform="translate(560, 220)">
        <motion.circle
          r="18" fill="none" stroke="#C8A96E" strokeOpacity="0.3"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <circle r="6" fill="#C8A96E" opacity="0.7" />
        <text x="0" y="-14" textAnchor="middle" fill="#888" fontSize="9" fontFamily="DM Mono">RELAY</text>
      </g>

      {/* Node 6: Forward Observer (Bottom Left) */}
      <g transform="translate(165, 470)">
        <rect x="-6" y="-6" width="12" height="12" fill="#FFF" rx="1" />
        <text x="0" y="-12" textAnchor="middle" fill="#888" fontSize="9" fontFamily="DM Mono">FWD OBS</text>
      </g>

      {/* Central Node: VANGUARD TOWER (The Anchor) — slightly off-center */}
      <g transform="translate(290, 260)">
        {/* Radar Ping Rings */}
        <motion.circle
          r="60"
          fill="url(#radarPing)"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.circle
          r="60"
          fill="url(#radarPing)"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeOut", delay: 2 }}
        />

        {/* Tower Core */}
        <circle r="20" fill="#C8A96E" />
        <circle r="26" fill="none" stroke="#C8A96E" strokeWidth="2" strokeDasharray="6 4" />

        {/* Tower Icon inside core */}
        <path d="M-4 10 L4 10 L2 -8 L-2 -8 Z" fill="#111" />
        <circle cx="0" cy="-10" r="3" fill="#FFF" />

        <text x="0" y="40" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="bold" fontFamily="Inter">NOCX</text>
        <text x="0" y="55" textAnchor="middle" fill="#C8A96E" fontSize="9" fontFamily="DM Mono">MESH ANCHOR</text>
      </g>
    </svg>
  );
};

export default function ProductNOCX() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const graphicY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      className="py-[160px] bg-[#080a0d] border-b border-white/10 relative overflow-hidden"
      id="nocx"
    >
      {/* Background ambient glow matching the dark command center vibe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C8A96E]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">

          {/* Visual — animated mesh network */}
          <motion.div
            className="w-full md:w-1/2 order-first md:order-last"
            style={{ y: graphicY }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <MeshNetworkSVG />
          </motion.div>

          {/* Text Description */}
          <div className="w-full md:w-1/2 order-last md:order-first pt-10 pb-[10vh]">
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: 48 }}
              viewport={{ once: true, margin: "-100px" }}
              className="h-[2px] bg-[#C8A96E] mb-6"
            />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="font-display text-[clamp(40px,6.5vw,72px)] leading-none tracking-[-0.02em] text-white mb-6"
            >
              NOCX OS
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="text-xl font-medium text-[#e0e0e0] mb-6"
            >
              The Distributed Battlefield Operating System
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3 }}
              className="text-[16px] leading-[1.8] text-[#aaaaaa] mb-12 text-justify"
            >
              NOCX seamlessly unites heterogeneous defense assets into an intelligent, unbreakable operational fabric. Engineered to thrive at the tactical edge, it delivers autonomous decision support and real-time swarm coordination, operating with absolute independence from centralized cloud infrastructure.
            </motion.p>

            {/* Dynamic Capabilities replacing Pills */}
            <div className="flex flex-col gap-8 mb-12">
              {capabilities.map((cap, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, margin: "-15% 0px -15% 0px" }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.1 }}
                  className="pl-5 border-l border-[#C8A96E]/50"
                >
                  <h3 className="text-lg font-semibold text-white mb-1">{cap.title}</h3>
                  <p className="text-[14px] leading-relaxed text-[#888]">{cap.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              href="#contact"
              className="text-[15px] font-medium text-white hover:text-[#C8A96E] transition-colors inline-flex items-center gap-2"
            >
              Learn about Edge Autonomy →
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
