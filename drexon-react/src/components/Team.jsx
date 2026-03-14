import React from 'react';
import { motion } from 'framer-motion';

export default function Team() {
  const teamMembers = [
    {
      name: "Cmdr. Rajan Khanna (Retd.)",
      title: "VP, Strategic Deployments",
      bio: "22 years Indian Navy. Led rapid prototyping for subsurface autonomous vehicles. Built the first NOCX deployment doctrine.",
    },
    {
      name: "Dr. Aditi V.",
      title: "Head of AI Perception",
      bio: "PhD in Computer Vision, IISc Bangalore. Former lead at a major defence contractor for next-gen targeting optics.",
    },
    {
      name: "Vikram Sethi",
      title: "Chief Systems Architect",
      bio: "B.Tech IIT Madras. Ex-ISRO. Architected the offline-first mesh protocol that powers the Vanguard suite.",
    },
    {
      name: "Col. Sarah Menon (Retd.)",
      title: "Director of Field Operations",
      bio: "Army Aviation Corps. Pioneer in integrating unmanned swarms with manned attack helicopter squadrons. ",
    }
  ];

  return (
    <section id="team" style={{ background: "#ffffff", padding: "120px 0", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">

        {/* Hero Section */}
        <div className="mb-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "12px",
              letterSpacing: "2.5px",
              color: "#c8a96e", // Keep the gold accent
              textTransform: "uppercase",
              marginBottom: 16,
            }}>
            Leadership
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              color: "#080a0d",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.15,
              maxWidth: 800,
              margin: "0 auto",
              whiteSpace: "nowrap",
            }}>
            Forged in the Field. Sharpened by Technology.
          </motion.h2>
        </div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {teamMembers.map((member, idx) => (
            <motion.div
              key={idx}
              className="group relative"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
            >

              {/* Photo Placeholder */}
              <div style={{
                width: "100%",
                aspectRatio: "3/4",
                background: "rgba(0, 0, 0, 0.03)",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                borderRadius: 4,
                marginBottom: 20,
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                {/* Subtle overlay effect */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(255,255,255,0.8) 0%, transparent 50%)",
                  opacity: 0.5,
                  transition: "opacity 0.3s ease"
                }} className="group-hover:opacity-100" />
              </div>

              {/* Text Info */}
              <div>
                <h3 style={{
                  fontSize: "1.1rem",
                  color: "#080a0d",
                  marginBottom: 6,
                  fontWeight: 600,
                  lineHeight: 1.25
                }}>
                  {member.name}
                </h3>
                <p style={{
                  fontFamily: "DM Mono, monospace",
                  fontSize: "11px",
                  color: "#c8a96e",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  marginBottom: 16,
                  fontWeight: 500
                }}>
                  {member.title}
                </p>
                <div style={{
                  width: "24px",
                  height: "1px",
                  background: "rgba(0,0,0,0.15)",
                  marginBottom: 16
                }} />
                <p style={{
                  fontSize: "0.92rem",
                  color: "rgba(0,0,0,0.6)",
                  lineHeight: 1.65
                }}>
                  {member.bio}
                </p>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="border-t border-black/5 pt-16 flex justify-center"
        >
          <div style={{
            display: "inline-block",
            padding: "16px 32px",
            border: "1px solid rgba(200,169,110,0.3)",
            background: "rgba(200,169,110,0.05)",
            borderRadius: "100px",
            textAlign: "center"
          }}>
            <p style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "12px",
              letterSpacing: "1px",
              color: "rgba(0,0,0,0.6)",
              textTransform: "uppercase",
              fontWeight: 500
            }}>
              Different backgrounds. <span style={{ color: "#c8a96e", fontWeight: 600 }}>One mission.</span> Zero compromise.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
