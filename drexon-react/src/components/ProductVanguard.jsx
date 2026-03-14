import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import radarImage from '../assets/radar.jpeg';

const capabilities = [
  {
    title: "High-Resolution Tracking",
    desc: "Uses FMCW waveforms for high-resolution range-Doppler detection, tracking low-RCS, slow-moving targets."
  },
  {
    title: "Multi-Target Engagement",
    desc: "The system features an IMM-Kalman tracker for robust tracking in highly cluttered environments."
  },
  {
    title: "HIL Simulation",
    desc: "Paired with a high-fidelity hardware-in-the-loop simulator for full system validation and waveform optimization."
  }
];

const RadarScannerSVG = () => {
  return (
    <svg
      className="w-full max-w-[500px] mx-auto drop-shadow-2xl"
      viewBox="0 0 500 500"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vanguard Radar Scan Visualization"
    >
      <defs>
        <linearGradient id="radarSweep" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#C8A96E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Radar grid and rings */}
      <g stroke="#C8A96E" strokeOpacity="0.2" fill="none">
        <circle cx="250" cy="250" r="230" strokeWidth="1" />
        <circle cx="250" cy="250" r="170" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="250" cy="250" r="110" strokeWidth="1" />
        <circle cx="250" cy="250" r="50" strokeWidth="1" strokeDasharray="2 4" />

        {/* Crosshairs */}
        <line x1="250" y1="20" x2="250" y2="480" strokeWidth="1" />
        <line x1="20" y1="250" x2="480" y2="250" strokeWidth="1" />

        {/* Diagonal Crosshairs */}
        <line x1="87" y1="87" x2="413" y2="413" strokeWidth="0.5" strokeOpacity="0.1" />
        <line x1="87" y1="413" x2="413" y2="87" strokeWidth="0.5" strokeOpacity="0.1" />
      </g>

      {/* Sweeping radar beam */}
      <motion.g
        initial={{ rotate: 360 }}
        animate={{ rotate: 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        style={{ originX: "0px", originY: "230px" }}
      >
        <path d="M 250 250 L 250 20 A 230 230 0 0 1 480 250 Z" fill="url(#radarSweep)" />
        <line x1="250" y1="250" x2="250" y2="20" stroke="#C8A96E" strokeWidth="2" strokeOpacity="0.8" />
      </motion.g>

      {/* Target Blip 1: Fast moving - position (360, 140) implies ~45 degrees or 0.125 progress of 4s = 0.5s */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [1, 0, 0, 0] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.5, 1], delay: 0.5 }}
      >
        <circle cx="160" cy="140" r="3" fill="#ff4444" />
        <motion.circle
          cx="160" cy="140" r="12" fill="none" stroke="#ff4444"
          initial={{ scale: 0.5, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
        />
        <text x="175" y="135" fill="#ff4444" fontSize="10" fontFamily="monospace">HOSTILE</text>
        <text x="175" y="148" fill="#888" fontSize="8" fontFamily="monospace">SPD: 240kn</text>
      </motion.g>

      {/* Target Blip 2: Slow moving - position (120, 320) implies ~240 degrees or 0.66 progress of 4s = 2.66s */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [1, 0, 0, 0] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.5, 0.6, 1], delay: 2.66 }}
      >
        <circle cx="350" cy="350" r="3" fill="#C8A96E" />
        <motion.circle
          cx="350" cy="350" r="10" fill="none" stroke="#C8A96E"
          initial={{ scale: 0.5, opacity: 1 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 2.66 }}
        />
        <text x="365" y="345" fill="#C8A96E" fontSize="10" fontFamily="monospace">DRONE TRK</text>
        <text x="365" y="358" fill="#888" fontSize="8" fontFamily="monospace">ALT: 400ft</text>
      </motion.g>

      {/* Target Blip 3: Distant - position (160, 100) implies ~300 degrees or 0.83 progress of 4s = 3.33s */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [1, 0, 0, 0] }}
        transition={{ duration: 4, repeat: Infinity, times: [0, 0.3, 0.4, 1], delay: 3.33 }}
      >
        <circle cx="360" cy="195" r="2" fill="#fff" />
        <text x="370" y="200" fill="#fff" fontSize="10" fontFamily="monospace">UAV-09</text>
      </motion.g>

      {/* Interface Elements */}
      <g stroke="#C8A96E" strokeWidth="2" strokeOpacity="0.5" fill="none">
        <path d="M 20 40 L 20 20 L 40 20" />
        <path d="M 460 20 L 480 20 L 480 40" />
        <path d="M 20 460 L 20 480 L 40 480" />
        <path d="M 460 480 L 480 480 L 480 460" />
      </g>

      {/* Scanning status */}
      <text x="30" y="470" fill="#C8A96E" fontSize="12" fontFamily="monospace" opacity="0.8">SCANNING...</text>
      <text x="400" y="470" fill="#C8A96E" fontSize="12" fontFamily="monospace" opacity="0.8">360° FMCW</text>
    </svg>
  );
};

export default function ProductVanguard() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const graphicY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-[160px] flex items-center overflow-hidden"
      id="vanguard"
      style={{
        backgroundImage: `url(${radarImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay to make text highly legible */}
      <div className="absolute inset-0 bg-black/85 transition-opacity" />

      {/* Glowing ambient background behind Vanguard components */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8A96E]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Text Description - Left side */}
          <div className="w-full lg:w-1/2 order-last lg:order-first">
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
              Vanguard
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="text-xl font-medium text-white/90 mb-6"
            >
              AESA Counter-Drone Radar System &amp; High-Fidelity HIL Simulator.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3 }}
              className="text-[17px] leading-[1.8] text-[#cccccc] mb-12 max-w-[600px] text-justify"
            >
              Vanguard is an indigenous X-band AESA radar operating at 9.4–9.5 GHz, anchored by a state-of-the-art 32-element digital beamforming array. It elevates tactical awareness, empowering critical command decisions with unprecedented precision, even against the most elusive and low-profile threats.
            </motion.p>

            {/* Capabilities List */}
            <div className="flex flex-col gap-8">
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
              className="inline-flex items-center mt-12 px-8 py-4 bg-[#C8A96E] text-[#080a0d] text-sm font-bold tracking-wide rounded hover:bg-white transition-colors"
            >
              Request Technical Deep Dive
            </motion.a>
          </div>

          {/* Radar Animation - Right side */}
          <motion.div
            className="w-full lg:w-1/2 order-first lg:order-last flex justify-center lg:justify-end"
            style={{ y: graphicY }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <RadarScannerSVG />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
