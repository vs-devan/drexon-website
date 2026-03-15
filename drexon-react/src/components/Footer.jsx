import Drexon from '../assets/Drexon.png';
export default function Footer() {
  const year = new Date().getFullYear();

  const NAV = [
    {
      heading: "Products",
      links: [
        { label: "Vanguard", href: "#vanguard" },
        { label: "NOCX", href: "#nocx" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "Team", href: "#team" },
        { label: "Jobs", href: "#jobs" },
        { label: "Blog", href: "#blogs" },
      ],
    },
    {
      heading: "Contact",
      links: [
        { label: "Request Briefing", href: "#contact" },
        { label: "contact@drexonindustries.in", href: "mailto:contact@drexonindustries.in" },
        { label: "IIT Madras, Chennai", href: "#" },
      ],
    },
  ];

  return (
    <footer style={{ background: "#080a0d", borderTop: "1px solid rgba(255,255,255,0.07)" }}>

      {/* ─── CTA BAND ──────────────────────────────────── */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "32px 0" }}>
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 text-center sm:text-left">
          <p style={{
            fontFamily: "IBM Plex Mono, var(--font-mono, monospace)",
            fontSize: "13px",
            letterSpacing: "1px",
            color: "#ffffff",
            textTransform: "uppercase",
            margin: 0,
          }}>
            <span style={{ color: "#c8a96e", marginRight: "8px" }}>SOVEREIGN DEFENCE TECHNOLOGY —</span> Built in India. Operated at the edge.
          </p>
        </div>
      </div>

      {/* ─── MAIN GRID ─────────────────────────────────── */}
      <div style={{ padding: "52px 0 40px" }}>
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8">
          {/*
            Mobile:   brand full-width, then 3 nav cols in a 3-col grid
            md+:      4-col grid  [brand 1.6fr | each nav 1fr]
          */}
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 md:gap-8">

            {/* Brand */}
            <div>
              <p style={{
                fontSize: "14px",
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.75,
                maxWidth: 290,
                marginBottom: 24,
              }}>
                The sovereign defence technology stack India has been waiting to build. Autonomous surveillance. Multi-domain command. Zero foreign dependency.
              </p>
              <div className="flex flex-wrap gap-2">
                {["IIT Madras", "Made in India", "DPIIT Recognised"].map(badge => (
                  <span key={badge} style={{
                    fontFamily: "DM Mono, monospace",
                    fontSize: "10px",
                    letterSpacing: "1.2px",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 2,
                    padding: "4px 7px",
                  }}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Nav cols — on mobile these sit in a 3-col sub-grid */}
            <div className="col-span-1 md:contents">
              <div className="grid grid-cols-3 md:contents gap-6">
                {NAV.map(col => (
                  <div key={col.heading}>
                    <p style={{
                      fontFamily: "DM Mono, monospace",
                      fontSize: "10px",
                      letterSpacing: "2.5px",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.25)",
                      marginBottom: 16,
                    }}>
                      {col.heading}
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                      {col.links.map(link => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            style={{
                              fontSize: "14px",
                              color: "rgba(255,255,255,0.45)",
                              textDecoration: "none",
                              transition: "color 0.15s",
                              wordBreak: "break-word",
                            }}
                            onMouseEnter={e => e.currentTarget.style.color = "#ffffff"}
                            onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ─── BOTTOM BAR ────────────────────────────────── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "18px 0 10px 0" }}>
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4 text-center sm:text-left">

          <p
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "10px",
              letterSpacing: "0.5px",
              color: "rgba(255,255,255,0.18)",
            }}
            className="max-w-[260px] sm:max-w-none"
          >
            © {year} Drexon Industries Pvt. Ltd. · All rights reserved.
          </p>

          <div className="flex gap-6 justify-center">
            {["Privacy Policy", "Terms of Use"].map(item => (
              <a
                key={item}
                href="#"
                style={{
                  fontFamily: "DM Mono, monospace",
                  fontSize: "10px",
                  letterSpacing: "0.5px",
                  color: "rgba(255,255,255,0.18)",
                  textDecoration: "none",
                  transition: "color 0.15s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.18)")}
              >
                {item}
              </a>
            ))}
          </div>

        </div>
      </div>

      {/* ─── LARGE BRANDING ────────────────────────────── */}
      <div className="w-full overflow-hidden flex justify-center items-end" style={{ paddingTop: "80px" }}>
        <h1 style={{
          fontSize: "clamp(6rem, 17.5vw, 24rem)",
          fontWeight: 800,
          color: "#ffffff",
          margin: 0,
          lineHeight: 0.75,
          letterSpacing: "-0.05em",
          textTransform: "uppercase",
          opacity: 0.95,
        }}>
          DREXON
        </h1>
      </div>

    </footer>
  );
}