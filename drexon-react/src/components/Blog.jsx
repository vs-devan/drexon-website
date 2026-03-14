import React from 'react';
import { motion } from 'framer-motion';

export default function Blog() {
  const articles = [
    {
      title: "Legacy Systems Failing Modern Threats",
      summary: "Why traditional defence architectures are insufficient for asymmetrical warfare.",
      date: "Mar 12, 2026",
      tag: "Strategy"
    },
    {
      title: "AI in Battlefield Decisions",
      summary: "How machine learning models are accelerating command-level response times.",
      date: "Feb 28, 2026",
      tag: "AI"
    },
    {
      title: "Ethics of Autonomy",
      summary: "Navigating the moral landscape of self-governing defence systems.",
      date: "Jan 15, 2026",
      tag: "Ethics"
    },
    {
      title: "Behind the Build",
      summary: "An inside look at the engineering of Drexon's Vanguard Radar suite.",
      date: "Dec 04, 2025",
      tag: "Engineering"
    }
  ];

  return (
    <section id="blogs" style={{ background: "#080a0d", padding: "120px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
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
              fontSize: "12px",
              letterSpacing: "2.5px",
              color: "rgba(200,169,110,0.8)",
              textTransform: "uppercase",
              marginBottom: 16,
            }}>
            Insights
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
            Where Strategy Meets the Speed of AI.
          </motion.h2>
        </div>

        {/* Article Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24"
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
          {articles.map((article, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
              className="group cursor-pointer flex flex-col justify-between"
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                borderRadius: 8,
                padding: "32px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                e.currentTarget.style.borderColor = "rgba(200,169,110,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.02)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)";
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: "11px",
                    color: "rgba(200,169,110,0.9)",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    padding: "4px 8px",
                    border: "1px solid rgba(200,169,110,0.2)",
                    borderRadius: 4
                  }}>
                    {article.tag}
                  </span>
                  <span style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.4)"
                  }}>
                    {article.date}
                  </span>
                </div>
                <h3 style={{
                  fontSize: "1.25rem",
                  color: "#ffffff",
                  marginBottom: 10,
                  fontWeight: 500,
                  lineHeight: 1.3,
                }}>
                  {article.title}
                </h3>
                <p style={{
                  fontSize: "1.05rem",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.6,
                  fontWeight: 250,
                }}>
                  {article.summary}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2">
                <span style={{
                  fontSize: "12px",
                  color: "#ffffff",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                }}>
                  Read Article
                </span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transition: "transform 0.2s" }} className="group-hover:translate-x-1">
                  <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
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
          className="border-t border-white/10 pt-16 text-center"
        >
          <p style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "14px",
            letterSpacing: "1px",
            color: "rgba(255,255,255,0.4)",
            textTransform: "uppercase",
          }}>
            The mission never pauses. Neither do we.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
