import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/* =========================================================
   ✨ Animation Variants
   ========================================================= */
const slideLeft = {
  hidden: { opacity: 0, x: -120 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -120 },
};

const slideRight = {
  hidden: { opacity: 0, x: 120 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 120 },
};

/* =========================================================
   🎬 Main Component — PlacementSection
   ========================================================= */
export default function PlacementSection() {
  const features = [
    {
      title: "Dedicated 100% Job Assistance",
      subtitle: "Placement Assistance",
      description:
        "Our dedicated placement cell connects students with top studios and media companies through strong industry partnerships and recurring recruitment drives.",
      stats: [
        { number: "300+", label: "Students Placed" },
        { number: "120+", label: "Hiring Studios" },
      ],
      image: "/images/placement.jpg",
      reverse: false,
    },
    {
      title: "Personal Attention & Guidance",
      subtitle: "Focused Learning Tailored to You",
      description:
        "Individual focus with customized learning paths tailored to your skill level and career goals. Our mentors guide you every step of the way to master editing with confidence.",
      image: "/images/guidance.jpg",
      reverse: true,
    },
    {
      title: "Learn with Professional Footage",
      subtitle: "Industry-Standard Experience",
      description:
        "Work with real professional footage used in the industry for authentic learning experience and real-world exposure.",
      image: "/images/pro-footage.jpg",
      reverse: false,
    },
    {
      title: "Unlimited Lab Hours",
      subtitle: "Freedom to Practice",
      description:
        "Practice as much as you want with unlimited access to our editing labs and workstations — anytime, any day.",
      image: "/images/lab-hours.jpg",
      reverse: true,
    },
    {
      title: "Professional Trainers",
      subtitle: "Learn from Industry Experts",
      description:
        "Highly experienced trainers from the media industry teaching editing theory, special effects, and transitions to make you production-ready.",
      image: "/images/trainers.jpg",
      reverse: false,
    },
    {
      title: "Project-Based Learning",
      subtitle: "Build Your Real Portfolio",
      description:
        "Create your own professional portfolio with real projects and get certified upon completion to stand out in the media industry.",
      image: "/images/project-learning.jpg",
      reverse: true,
    },
  ];

  return (
    <section className="relative bg-black text-white overflow-hidden w-full">
      {/* ---------------- Background Glow ---------------- */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-800/10 via-black to-black blur-[120px]" />

      {/* ---------------- Section Header ---------------- */}
      <div className="relative z-10 text-center py-12 md:py-16 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 bg-clip-text text-transparent"
        >
          What Makes Us Different
        </motion.h2>
        <p className="text-gray-400 text-base sm:text-lg md:text-xl mt-4 max-w-2xl mx-auto">
          Experience world-class training with features that ensure your success.
        </p>
      </div>

      {/* ---------------- Animated Features ---------------- */}
      <div className="relative z-10 space-y-8 sm:space-y-12 md:space-y-16 lg:space-y-20">
        {features.map((f, i) => (
          <AnimatedFeature key={i} {...f} />
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   🧩 Reusable Animated Feature Section
   ========================================================= */
function AnimatedFeature({ title, subtitle, description, stats, image, reverse }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4, once: true }); // 👈 only trigger once
  const imageAnim = reverse ? slideRight : slideLeft;
  const textAnim = reverse ? slideLeft : slideRight;

  return (
    <section
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 px-5 sm:px-8 md:px-12 w-full max-w-7xl mx-auto overflow-hidden min-h-[70vh] ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
      style={{ perspective: "1000px" }}
    >
      {/* ---------------- Image Section ---------------- */}
      <motion.div
        variants={imageAnim}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"} // 👈 stays visible after first trigger
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-full md:w-1/2 flex justify-center"
      >
        <div className="relative w-[90%] max-w-[420px] sm:max-w-[460px] md:max-w-[500px]">
          <div className="absolute -inset-6 bg-gradient-to-r from-pink-600/30 to-purple-600/20 blur-3xl rounded-full" />
          <motion.img
            src={image}
            alt={title}
            className="relative z-10 w-full h-auto rounded-3xl object-cover shadow-[0_0_60px_rgba(236,72,153,0.25)]"
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </motion.div>

      {/* ---------------- Text Section ---------------- */}
      <motion.div
        variants={textAnim}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"} // 👈 same fix here
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-full md:w-1/2 text-center md:text-left space-y-3 sm:space-y-5"
      >
        {subtitle && (
          <p className="text-xs sm:text-sm uppercase tracking-widest text-pink-400 font-semibold">
            {subtitle}
          </p>
        )}

        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
          {title}
        </h3>

        <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
          {description}
        </p>

        {stats && (
          <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-3">
            {stats.map((s, i) => (
              <div key={i}>
                <h4 className="text-2xl sm:text-3xl font-bold text-pink-400">
                  {s.number}
                </h4>
                <p className="text-gray-400 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 25px rgba(236,72,153,0.3)",
          }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 font-semibold text-sm sm:text-base shadow-[0_0_20px_rgba(236,72,153,0.2)] hover:shadow-[0_0_40px_rgba(236,72,153,0.3)] transition"
        >
          Learn More →
        </motion.button>
      </motion.div>
    </section>
  );
}

