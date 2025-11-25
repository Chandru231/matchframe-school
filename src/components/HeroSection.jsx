import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const [navHeight, setNavHeight] = useState(80); // default fallback

  // Dynamically measure navbar height
  useEffect(() => {
    const navbar = document.querySelector("nav");
    if (navbar) {
      const updateHeight = () => {
        setNavHeight(navbar.offsetHeight);
        document.documentElement.style.setProperty(
          "--navbar-height",
          `${navbar.offsetHeight}px`
        );
      };
      updateHeight();
      window.addEventListener("resize", updateHeight);
      return () => window.removeEventListener("resize", updateHeight);
    }
  }, []);

  // 🍎 Smooth fade-rise-scale animation
  const smoothFade = {
    hidden: { opacity: 0, y: 60, scale: 0.98 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.25,
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1], // Apple's signature motion
      },
    }),
  };

  const words = ["Become", "a", "Professional"];
  const subWords = ["Video/", "Film", "Editor"];

  return (
    <section
      id="home"
      style={{
        minHeight: `calc(100vh - ${navHeight}px)`,
        paddingTop: `${navHeight + 20}px`, // keeps space below navbar
      }}
      className="
        relative w-full overflow-hidden flex flex-col justify-center text-white
        pb-16 sm:pb-20
        transition-all duration-500 ease-out
      "
    >
      {/* 🎥 Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/videos/editing-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* 🖤 Layered Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black/90 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_75%)]" />

      {/* ✨ Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/10 rounded-full"
            style={{
              width: Math.random() * 5 + 3,
              height: Math.random() * 5 + 3,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>

      {/* 🧠 Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Heading */}
        <motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-extrabold leading-tight text-4xl xs:text-5xl sm:text-6xl md:text-7xl tracking-tight"
        >
          <div className="mb-2">
            {words.map((word, i) => (
              <motion.span
                key={i}
                variants={smoothFade}
                custom={i}
                className="inline-block mx-2 text-white"
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* Subheading */}
          <div className="mt-2">
            {subWords.map((word, i) => (
              <motion.span
                key={i}
                variants={smoothFade}
                custom={i + 3}
                className="inline-block mx-2 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400 bg-clip-text text-transparent"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={smoothFade}
          custom={6}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-base sm:text-lg md:text-xl mt-5 text-gray-300 max-w-2xl mx-auto"
        >
          Learn cinematic storytelling, cutting-edge editing, and post-production
          mastery from industry veterans.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={smoothFade}
          custom={7}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center gap-5 sm:gap-8 mt-10 flex-wrap"
        >
          <motion.button
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 40px rgba(56,189,248,0.3)",
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="px-8 py-3 bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-400 rounded-full font-semibold text-black shadow-lg hover:shadow-cyan-500/40 transition"
          >
            Enquire Now →
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.04,
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="px-8 py-3 border border-white/30 rounded-full backdrop-blur-sm transition text-white"
          >
            Join Seminar
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={smoothFade}
          custom={8}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: "500+", label: "Students Trained" },
            { value: "400+", label: "Students Placed" },
            { value: "100+", label: "Hiring Partners" },
            { value: "25+", label: "Years Experience" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(56,189,248,0.2)",
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-gradient-to-b from-white/10 to-white/5 border border-white/10 
                         p-5 rounded-2xl backdrop-blur-sm hover:border-cyan-400/30 transition"
            >
              <h3 className="text-3xl font-bold text-cyan-300">{stat.value}</h3>
              <p className="text-gray-300 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <motion.p
          variants={smoothFade}
          custom={10}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-sm text-gray-400 mt-10"
        >
          Across our branches in Bangalore and Chennai
        </motion.p>
      </div>
    </section>
  );
}
