import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const courses = [
  {
    title: "Premiere Pro Masterclass",
    badge: "50 Days",
    desc: "Pro workflows for creators & YouTubers with real projects.",
    image: "/images/c-b-1.jpg",
  },
  {
    title: "DaVinci Resolve — Color Grading",
    badge: "3 Months",
    desc: "Cinematic DI & grading techniques used in film.",
    image: "/images/c-b-2.jpg",
  },
  {
    title: "Final Cut Pro (FCP)",
    badge: "3 Months",
    desc: "Apple’s magnetic timeline + pro transitions.",
    image: "/images/c-b-3.jpg",
  },
  {
    title: "Avid Media Composer",
    badge: "4 Months",
    desc: "Hollywood narrative editing workflows.",
    image: "/images/c-b-4.jpg",
  },
  {
    title: "Advanced Diploma in Film Editing",
    badge: "6 Months",
    desc: "Multi-software mastery + 100% placement support.",
    image: "/images/c-b-5.jpg",
  },
  {
    title: "Professional Diploma (1 Year)",
    badge: "1 Year",
    desc: "Internship, mentorship & client projects.",
    image: "/images/c-b-6.jpg",
  },
];

export default function CoursesCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.4 });

  // Touch handling
  const touchStartX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta > 0) prevSlide();
      else nextSlide();
    }
  };

  // Auto slide
  useEffect(() => {
    if (paused || !isInView) return;
    const timer = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(timer);
  }, [paused, isInView, index]);

  const nextSlide = () => {
    setIndex((i) => (i + 1) % courses.length);
  };

  const prevSlide = () => {
    setIndex((i) => (i - 1 + courses.length) % courses.length);
  };

  const handleNext = () => {
    setPaused(true);
    nextSlide();
    setTimeout(() => setPaused(false), 1000);
  };

  const handlePrev = () => {
    setPaused(true);
    prevSlide();
    setTimeout(() => setPaused(false), 1000);
  };

  return (
    <section
      ref={sectionRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative py-28 bg-black text-white overflow-hidden select-none"
    >
      {/* Background animation */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.12),transparent_70%)]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <div className="relative z-10 text-center mb-14">
        <span className="px-4 py-1 text-xs border border-cyan-400/40 text-cyan-300 rounded-full">
          OUR COURSES
        </span>
        <h2 className="text-4xl md:text-6xl font-extrabold mt-4">
          Explore{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
            Professional Courses
          </span>
        </h2>
        <p className="text-gray-400 mt-3">
          From beginner to professional, we have the perfect course for your journey
        </p>
      </div>

      {/* Arrows */}
      <div className="hidden md:flex justify-between max-w-6xl mx-auto px-6 mb-8 z-20 relative">
        <button
          onClick={handlePrev}
          className="bg-white/5 hover:bg-white/10 p-3 rounded-full border border-cyan-400/30 transition"
        >
          <ArrowLeft className="text-cyan-300 w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="bg-white/5 hover:bg-white/10 p-3 rounded-full border border-cyan-400/30 transition"
        >
          <ArrowRight className="text-cyan-300 w-6 h-6" />
        </button>
      </div>

      {/* Main Carousel */}
      <div className="relative z-10 max-w-5xl mx-auto overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 120, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -120, scale: 0.96 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <div className="relative w-[90%] sm:w-[80%] md:w-[65%] h-[440px] rounded-3xl overflow-hidden border border-cyan-400/30 shadow-[0_0_50px_rgba(56,189,248,0.15)]">
              <motion.div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${courses[index].image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

              {/* Text */}
              <div className="absolute bottom-0 p-6 text-left z-10">
                <div className="inline-flex items-center gap-2 text-xs px-3 py-1 border border-cyan-400/40 bg-black/40 text-cyan-300 rounded-full mb-3">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  {courses[index].badge}
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {courses[index].title}
                </h3>
                <p className="text-gray-300 text-sm mb-4">
                  {courses[index].desc}
                </p>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(255,255,255,0.1)",
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex-1 py-2 text-sm rounded-xl border border-cyan-400/30 text-cyan-300"
                  >
                    Details
                  </motion.button>
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "#38bdf8",
                      color: "#000",
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex-1 py-2 text-sm rounded-xl bg-cyan-400 text-black font-semibold"
                  >
                    Enroll
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Price Info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 mt-10 text-center"
      >
        <div className="relative w-40 mx-auto mb-3">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent h-[2px] blur-md opacity-60" />
          <div className="bg-gradient-to-r from-transparent via-cyan-300 to-transparent h-[2px]" />
        </div>
        <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">
          Start Your Journey Into Film Editing
        </h3>
        <p className="text-gray-400 text-sm md:text-base mb-2">
          Learn hands-on from real industry mentors.
        </p>
        <motion.p
          animate={{
            opacity: [0.9, 1, 0.9],
            scale: [1, 1.03, 1],
          }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="text-lg md:text-2xl font-bold text-cyan-400"
        >
          Courses starting from{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400 bg-clip-text text-transparent font-extrabold">
            ₹25,000
          </span>
        </motion.p>
      </motion.div>
    </section>
  );
}
