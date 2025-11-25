import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

/* =========================================================
   🎬 Expert Trainers — Smooth, No Zoom Version
   ========================================================= */
const experts = [
  {
    name: "Giridharan",
    title: "Video Editing and Color Grading Mentor",
    experience: "8+ years",
    skills:
      "Expert in Avid Media Composer, DaVinci Resolve, and Final Cut Pro. Shapes confident, industry-ready editors.",
    image: "/images/founder1.jpg",
  },
  {
    name: "Shreya Prasad",
    title: "VFX & Motion Graphics Mentor",
    experience: "6+ years",
    skills:
      "Expert in After Effects, Fusion, and Nuke compositing for OTT and film post-production.",
    image: "/images/founder1.jpg",
  },
  {
    name: "Rajesh Kumar",
    title: "Sound Design & Mixing Trainer",
    experience: "10+ years",
    skills:
      "Pro Tools and Dolby Atmos expert with deep film audio design experience.",
    image: "/images/founder1.jpg",
  },
  {
    name: "Ananya Iyer",
    title: "Cinematography & Color Workflow Expert",
    experience: "9+ years",
    skills:
      "Specialized in camera-to-color pipeline and LUT-based cinematic grading.",
    image: "/images/founder1.jpg",
  },
  {
    name: "Vikram Rao",
    title: "Film Editing & DI Specialist",
    experience: "12+ years",
    skills:
      "Advanced editing workflows for feature films and OTT production environments.",
    image: "/images/founder1.jpg",
  },
  {
    name: "Deepa Nair",
    title: "Assistant Editor & Premiere Pro Expert",
    experience: "7+ years",
    skills:
      "Specialist in storytelling through creative timeline design and rhythmic pacing.",
    image: "/images/founder1.jpg",
  },
];

export default function ExpertTrainers() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  /* 📱 Handle Resize */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* 🔁 Auto Slide */
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % experts.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((i) => (i + 1) % experts.length);
  const prevSlide = () => setIndex((i) => (i - 1 + experts.length) % experts.length);

  const handleSwipe = (info) => {
    const swipePower = info.offset.x * info.velocity.x;
    if (swipePower > 5000) prevSlide();
    else if (swipePower < -5000) nextSlide();
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-black text-white py-28 overflow-hidden"
    >
      {/* Header */}
      <div className="text-center mb-14 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold text-amber-300 px-4 py-1 rounded-full border border-amber-600 bg-amber-900/30"
        >
          OUR EXPERT TEAM
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold mt-4"
        >
          <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
            Meet Your Expert Trainers
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-gray-400 mt-3"
        >
          Learn from industry professionals with real hands-on experience.
        </motion.p>
      </div>

      {/* Slider */}
      <div className="relative flex justify-center items-center">
        {/* Arrows */}
        <div className="hidden md:flex absolute w-full justify-between px-10 z-10">
          <button
            onClick={prevSlide}
            className="bg-white/5 hover:bg-white/10 p-3 rounded-full border border-amber-700 transition"
          >
            <ArrowLeft className="text-amber-400" />
          </button>
          <button
            onClick={nextSlide}
            className="bg-white/5 hover:bg-white/10 p-3 rounded-full border border-amber-700 transition"
          >
            <ArrowRight className="text-amber-400" />
          </button>
        </div>

        {/* Trainer Card — No zoom, clean slide */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(e, info) => handleSwipe(info)}
          className="w-full max-w-3xl px-6 cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1] }}
              className="relative bg-gradient-to-b from-amber-400/15 via-amber-300/10 to-transparent 
                         border border-amber-300/30 rounded-3xl p-8 flex flex-col sm:flex-row 
                         items-center gap-8 shadow-[0_0_60px_rgba(251,191,36,0.1)] 
                         hover:shadow-[0_0_100px_rgba(251,191,36,0.2)] 
                         transition-all duration-500"
            >
              {/* Image */}
              <div className="w-28 h-28 rounded-full border-4 border-amber-300 overflow-hidden shadow-lg flex-shrink-0">
                <img
                  src={experts[index].image}
                  alt={experts[index].name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Text */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-bold text-white">
                  {experts[index].name}
                </h3>
                <p className="text-amber-200 font-medium">
                  {experts[index].title}
                </p>
                <p className="text-sm text-gray-300 mt-2">
                  🎬 Experience: {experts[index].experience}
                </p>
                <p className="text-gray-100 text-sm bg-amber-950/40 rounded-xl p-3 border border-amber-700/30 mt-4 leading-relaxed">
                  {experts[index].skills}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-10 gap-3">
        {experts.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              i === index
                ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)] scale-110"
                : "bg-gray-700 hover:bg-amber-300/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
