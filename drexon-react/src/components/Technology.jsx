import { useEffect, useRef, useState } from "react";

const cards = [
  {
    title: "Edge-Native",
    desc: "All intelligence generated locally. No cloud. No single point of failure.",
  },
  {
    title: "Hardware-Agnostic",
    desc: "Plug-and-play sensor nodes. Legacy systems onboarded without vendor lock-in.",
  },
  {
    title: "Doctrine-Aligned",
    desc: "Role-based authority, dual-key lethal authorization, cryptographically signed audit trails.",
  },
  {
    title: "Made in India",
    desc: "Designed for Indian terrain, Indian operational doctrine, and Indian procurement realities.",
  },
];

export default function Technology() {
  const sectionRef = useRef(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;

      const scrollable = sectionHeight - viewportHeight;

      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));

      const progress = scrolled / scrollable;

      const index = Math.min(
        cards.length - 1,
        Math.round(progress * (cards.length - 1))
      );

      setActiveCard(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="technology"
      className="relative bg-[#0a0e13]"
      style={{
        height: `${cards.length * 55}vh`,
      }}
    >
      {/* background grid */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(200,169,110,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,110,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"
          style={{ opacity: 0.3 }}
        />
      </div>

      {/* sticky container */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center z-10 overflow-hidden">
        {/* title */}
        <div className="mb-16 text-center">
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-white leading-[1.15] mb-4">
            Designed to Outwatch,
            <br />
            Engineering to outlast.
          </h2>

          <p className="text-white/50 text-lg">
            Autonomous systems engineered for extreme conditions
          </p>
        </div>

        {/* card container */}
        <div className="relative w-full max-w-[800px] h-[320px] px-6 flex items-center justify-center">
          {cards.map((card, i) => {
            const offset = (i - activeCard) * 100;

            return (
              <div
                key={card.title}
                className="absolute inset-0 transition-all duration-700 ease-out will-change-transform"
                style={{
                  transform: `translateX(${offset}%) scale(${i === activeCard ? 1 : 0.92
                    })`,
                  opacity: i === activeCard ? 1 : 0,
                  zIndex: cards.length - Math.abs(i - activeCard),
                }}
              >
                <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.1] rounded-xl p-8 h-full flex flex-col justify-between shadow-2xl backdrop-blur-sm overflow-hidden">
                  {/* glow */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-[#c8a96e] to-transparent opacity-10 rounded-full blur-2xl"></div>

                  {/* content */}
                  <div className="relative z-10">
                    {/* header */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="text-[#c8a96e] text-sm font-mono font-bold tracking-wider mb-2">
                          0{i + 1}
                        </div>

                        <div className="flex gap-1">
                          {cards.map((_, idx) => (
                            <div
                              key={idx}
                              className={`h-[2px] rounded-full transition-all duration-300 ${idx <= activeCard
                                ? "bg-gradient-to-r from-[#c8a96e] to-cyan-400 w-4"
                                : "bg-white/20 w-3"
                                }`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="w-8 h-8 border border-[#c8a96e]/30 rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-[#c8a96e] rounded-full"></div>
                      </div>
                    </div>

                    <h3 className="font-display text-3xl md:text-4xl text-white mb-4 leading-tight">
                      {card.title}
                    </h3>

                    <p className="text-base text-white/60 leading-[1.7] max-w-md">
                      {card.desc}
                    </p>
                  </div>

                  {/* footer */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-white/40 text-sm font-mono">
                      {activeCard + 1} / {cards.length}
                    </span>

                    <div className="flex gap-1.5">
                      {cards.map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-1 h-1 rounded-full ${idx <= activeCard ? "bg-white/40" : "bg-white/20"
                            }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}