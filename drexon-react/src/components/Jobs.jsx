import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Jobs() {
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Engineering', 'Strategy'];

  const jobs = [
    {
      title: "Computer Vision Engineer",
      team: "Engineering",
      build: "Next-gen computer vision models for uncrewed platforms, optimizing detection and tracking algorithms for edge deployment in GPS-denied environments.",
      need: "Experience in PyTorch/TensorFlow, deep learning for object detection/tracking, and model deployment on edge hardware (TensorRT).",
    },
    {
      title: "Sensor Fusion & DSP Engineer",
      team: "Engineering",
      build: "High-resolution range-Doppler algorithms and multi-sensor tracking pipelines (Radar, EO/IR) developing IMM-Kalman filters to create a cohesive tactical picture.",
      need: "Radar signal processing (FFTs, clutter mitigation), state estimation, target tracking algorithms, and C++ implementations for real-time systems.",
    },
    {
      title: "Embedded & FPGA Engineer",
      team: "Engineering",
      build: "High-throughput RTL designs and mission-critical RTOS firmware bridging real-time sensor processing pipelines with tactical hardware execution.",
      need: "Expertise in Verilog/VHDL, timing closure, C/C++, microcontroller architectures, and modern AP SoC platforms (Xilinx Zynq/RFSoC).",
    },
    {
      title: "RF Engineer",
      team: "Engineering",
      build: "Next-generation X-band transceiver architectures, antenna arrays, and high-frequency microwave circuits for compact AESA radars.",
      need: "Experience in RF/microwave circuit design, EM simulation tools (HFSS/CST), antenna matching, and testing with spectrum/network analyzers.",
    },
    {
      title: "Founder's Office",
      team: "Strategy",
      build: "Strategic initiatives directly alongside the founders, driving operational scaling, defense procurement strategy, and critical cross-functional projects.",
      need: "Extreme adaptability, high agency, background in strategy/consulting or hyper-growth startups, and a deep interest in modern defense tech.",
    }
  ];

  const filteredJobs = filter === 'All' ? jobs : jobs.filter(job => job.team === filter);

  return (
    <section id="jobs" style={{ background: "#080a0d", padding: "120px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">

        {/* Hero Section */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "11px",
              letterSpacing: "2.5px",
              color: "rgba(200,169,110,0.8)",
              textTransform: "uppercase",
              marginBottom: 16,
            }}>
            Careers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              color: "#ffffff",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.15,
              maxWidth: 800,
            }}>
            The Next Frontier of National Defence Starts Here.
          </motion.h2>
        </div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontFamily: "DM Mono, monospace",
                fontSize: "12px",
                letterSpacing: "0.5px",
                background: filter === f ? "rgba(255,255,255,0.1)" : "transparent",
                color: filter === f ? "#ffffff" : "rgba(255,255,255,0.5)",
                border: `1px solid ${filter === f ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.1)"}`,
                padding: "8px 16px",
                borderRadius: 20,
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                if (filter !== f) {
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== f) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Jobs List */}
        <motion.div
          layout
          className="flex flex-col gap-4 mb-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job, idx) => (
              <motion.div
                key={job.title} // Use unique property instead of idx for AnimatePresence
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4 }}
                className="group"
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderRadius: 8,
                  padding: "32px",
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "24px",
                  transition: "background 0.3s ease",
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)"}
              >
                <div className="md:grid md:grid-cols-[1.5fr_2fr_2fr_auto] md:gap-8 md:items-start flex flex-col gap-6">

                  {/* Title & Team */}
                  <div>
                    <h3 style={{ fontSize: "1.15rem", color: "#ffffff", marginBottom: 6, fontWeight: 500, lineHeight: 1.25 }}>
                      {job.title}
                    </h3>
                    <span style={{ fontFamily: "DM Mono, monospace", fontSize: "11px", color: "rgba(200,169,110,0.8)" }}>
                      {job.team}
                    </span>
                  </div>

                  {/* What you'll build */}
                  <div>
                    <h4 style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                      What you'll build
                    </h4>
                    <p style={{ fontWeight: 250, fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
                      {job.build}
                    </p>
                  </div>

                  {/* What we need */}
                  <div>
                    <h4 style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                      What we need
                    </h4>
                    <p style={{ fontWeight: 250, fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
                      {job.need}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="md:text-right self-center">
                    <a href="mailto:careers@drexonindustries.in" style={{
                      display: "inline-block",
                      padding: "10px 24px",
                      background: "#ffffff",
                      color: "#080a0d",
                      fontSize: "13px",
                      fontWeight: 600,
                      borderRadius: 4,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      transition: "transform 0.2s"
                    }}
                      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                    >
                      Apply Now
                    </a>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer Note & Closing */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <p style={{
            fontSize: "1rem",
            color: "rgba(255,255,255,0.7)",
            marginBottom: 16
          }}>
            No open role? We still want to hear from you.
          </p>
          <p style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "14px",
            letterSpacing: "1px",
            color: "rgba(200,169,110,0.8)",
            textTransform: "uppercase",
          }}>
            Join the team that's redefining how nations stay safe.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
