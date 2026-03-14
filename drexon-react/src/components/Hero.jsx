import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import land from '../assets/land.png';
import sky from '../assets/sky.png';
import sea from '../assets/sea.png';

const BLOCKS = [

  {
    id: "air",
    label: "AIR",
    sub: "Aerial Surveillance",
    src: sky,
  },
  {
    id: "land",
    label: "LAND",
    sub: "Ground Operations",
    src: land,
  },
  {
    id: "sea",
    label: "SEA",
    sub: "Maritime Defence",
    src: sea,
  },


];

function GlitchCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let frame = 0;
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      frame++;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      const shouldGlitch = Math.sin(frame * 0.02) > 0.94;

      if (shouldGlitch) {

        const slices = 3 + Math.floor(Math.random() * 3);

        for (let i = 0; i < slices; i++) {

          const y = Math.random() * h;
          const sliceH = 1 + Math.random() * 3;
          const shift = (Math.random() - 0.5) * 16;

          ctx.fillStyle = "rgba(255,0,0,0.07)";
          ctx.fillRect(shift, y, w, sliceH);

          ctx.fillStyle = "rgba(0,160,255,0.06)";
          ctx.fillRect(-shift * 0.6, y + 1, w, sliceH);

          if (Math.random() > 0.75) {
            ctx.fillStyle = "rgba(255,255,255,0.05)";
            ctx.fillRect(0, y, w, 1);
          }
        }
      }

      if (frame % 3 === 0) {
        ctx.fillStyle = "rgba(0,0,0,0.012)";
        for (let y = 0; y < h; y += 4) {
          ctx.fillRect(0, y, w, 1);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 3,
        pointerEvents: "none",
      }}
    />
  );
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Stop glitchy filters after 2 seconds
    const t = setTimeout(() => setIsLoaded(true), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <header
      id="hero"
      className="relative flex flex-col overflow-hidden"
      style={{
        minHeight: "100svh",
        paddingTop: "var(--nav-height, 72px)",
      }}
    >

      {/* Background */}

      <div className="absolute inset-0 z-0 flex">

        {BLOCKS.map((block, i) => (

          <motion.div
            key={block.id}
            className="relative overflow-hidden"
            style={{ flex: 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <img
              src={block.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: isLoaded
                  ? "brightness(0.85) grayscale(0%) contrast(1.05)"
                  : "brightness(0.25) grayscale(50%) contrast(1.2)",
                transition: "filter 3s ease-in-out",
              }}
            />

            {/* Bottom label */}

            <motion.div
              className="absolute bottom-0 left-0 right-0 z-10 flex flex-col items-center pb-6 gap-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.1 + i * 0.12,
                duration: 0.8,
              }}
            >

              <div
                style={{
                  width: 18,
                  height: 1,
                  background: "rgba(255,255,255,0.15)",
                  marginBottom: 5,
                }}
              />

              <span
                style={{
                  fontFamily: "DM Mono, monospace",
                  fontSize: "11px",
                  letterSpacing: "3.5px",
                  color: "rgba(255,255,255,0.45)",
                  textTransform: "uppercase",
                }}
              >
                {block.label}
              </span>

              <span
                className="hidden sm:block"
                style={{
                  fontFamily: "DM Mono, monospace",
                  fontSize: "10px",
                  letterSpacing: "1px",
                  color: "rgba(255,255,255,0.18)",
                  textTransform: "uppercase",
                }}
              >
                {block.sub}
              </span>

            </motion.div>

            {i < BLOCKS.length - 1 && (
              <div
                className="absolute top-0 right-0 bottom-0 z-10"
                style={{
                  width: 1,
                  background: "rgba(255,255,255,0.07)",
                }}
              />
            )}

          </motion.div>
        ))}

        {/* Gradient overlay */}

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 2,
            background: isLoaded
              ? "linear-gradient(100deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 35%, transparent 65%, transparent 100%)"
              : "linear-gradient(100deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 35%, rgba(0,0,0,0.32) 65%, rgba(0,0,0,0.18) 100%)",
            transition: "background 3s ease-in-out",
          }}
        />

        {/* Bottom fade */}

        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            zIndex: 2,
            height: 160,
            background: isLoaded
              ? "linear-gradient(to bottom, transparent, rgba(0,0,0,0.3))"
              : "linear-gradient(to bottom, transparent, rgba(0,0,0,0.55))",
            transition: "background 3s ease-in-out",
          }}
        />

        {!isLoaded && <GlitchCanvas />}

      </div>

      {/* Content */}

      <div
        className="relative flex flex-col justify-center items-center flex-1 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-0 sm:pb-20 text-center"
        style={{ zIndex: 4 }}
      >

        <motion.div
          className="flex items-center justify-center gap-3 mb-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >

          <div
            style={{
              width: 18,
              height: 1,
              background: "rgba(200,169,110,0.75)",
            }}
          />

          <span
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "11px",
              letterSpacing: "3.5px",
              color: "rgba(234, 168, 47, 1)",
              textTransform: "uppercase",
            }}
          >
            Autonomous Defence Systems
          </span>

          <div
            style={{
              width: 18,
              height: 1,
              background: "rgba(200,169,110,0.75)",
            }}
          />

        </motion.div>

        <motion.h1
          className="font-display leading-[1.1] tracking-tight text-center md:whitespace-nowrap"
          style={{
            fontSize: "clamp(1.6rem, 5vw, 3rem)",
            color: "#ffffff",
            textShadow: "0 4px 24px rgba(0,0,0,0.4)",
            maxWidth: "95%",
            margin: "0 auto",
            padding: "0 16px"
          }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Intelligence at the Edge of India's Frontier.
        </motion.h1>

      </div>
    </header>
  );
}