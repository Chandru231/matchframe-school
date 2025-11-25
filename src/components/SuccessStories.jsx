import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

/* =========================================================
   💬 Testimonials Data
   ========================================================= */
const testimonials = [
  {
    quote:
      "I had an excellent experience at Match Frame Editing School. The faculty was very knowledgeable and supportive, explaining advanced editing techniques in simple, understandable steps. We got to work on real film footage and assignments, which gave me hands-on confidence.",
    name: "Raki Gowda",
    course: "Learning Avid Media Composer, DaVinci Resolve & Premiere Pro",
    img: "/images/founder1.jpg",
  },
  {
    quote:
      "Best place to learn advanced editing and colour grading, hands-on real footage. The faculty and Soundar Sir are very helpful and share great insights.",
    name: "Bala Muralikrishna",
    course: "Learning Premiere Pro & DaVinci Resolve",
    img: "/images/founder1.jpg",
  },
  {
    quote:
      "Perfect institute for anyone serious about building a career in editing.",
    name: "Satish",
    course: "Advanced Diploma in Film & Video Editing",
    img: "/images/founder1.jpg",
  },
  {
    quote:
      "Best place to learn professional film editing with industry-standard guidance. Friendly mentors and practical training made learning easy and effective.",
    name: "Dinesh Karthika",
    course: "Professional Diploma in Film & Video Editing",
    img: "/images/founder1.jpg",
  },
  {
    quote:
      "Match Frame transformed my skills and confidence. Real-time projects and mentor feedback helped me get my first internship in post-production!",
    name: "Ananya Rao",
    course: "Advanced Diploma in Film & Video Editing",
    img: "/images/founder1.jpg",
  },
];

/* =========================================================
   🎬 SuccessStories Component — Card Hover Pause Only
   ========================================================= */
export default function SuccessStories() {
  const [x, setX] = useState(0);
  const [direction, setDirection] = useState("left");
  const [paused, setPaused] = useState(false);

  /* ---------------- Auto Rotation ---------------- */
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      move(direction === "left" ? -1 : 1);
    }, 40);
    return () => clearInterval(timer);
  }, [direction, paused]);

  const move = (dir) => {
    setX((prev) => {
      const totalWidth = testimonials.length * 460;
      let newX = prev + dir * 1.5;
      if (newX <= -totalWidth) newX = 0;
      if (newX > 0) newX = -totalWidth;
      return newX;
    });
  };

  return (
    <section
      className="relative bg-black text-white overflow-hidden py-24 select-none"
      // 👇 Only keep touch pause (mobile/tablet)
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* 🌈 Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/10 to-black blur-[100px]" />

      {/* 🌟 Section Heading */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 bg-clip-text text-transparent"
        >
          Success <span className="text-white">Stories</span>
        </motion.h2>
        <p className="text-gray-400 text-lg mt-3">
          Students who transformed their careers
        </p>
        <div className="h-[2px] w-40 mx-auto mt-5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
      </div>

      {/* ⬅️➡️ Control Buttons */}
      <button
        onClick={() => setDirection("right")}
        className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 p-3 rounded-full border border-white/20 transition"
      >
        <ArrowLeft className="w-6 h-6 text-pink-400" />
      </button>

      <button
        onClick={() => setDirection("left")}
        className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 p-3 rounded-full border border-white/20 transition"
      >
        <ArrowRight className="w-6 h-6 text-pink-400" />
      </button>

      {/* 🔁 Infinite Scrolling Testimonials */}
      <div className="relative overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex gap-10 px-8 py-2"
          transition={{ type: "spring", stiffness: 60, damping: 20 }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <motion.div
              key={i}
              onMouseEnter={() => setPaused(true)}  // 👈 Pause when hovering card
              onMouseLeave={() => setPaused(false)} // 👈 Resume when leaving card
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 40px rgba(236,72,153,0.3)",
              }}
              transition={{ duration: 0.3 }}
              className="w-[420px] flex-shrink-0 bg-gradient-to-br from-zinc-900/60 to-black border border-zinc-800 
                         rounded-2xl p-7 text-left shadow-[0_0_25px_rgba(236,72,153,0.15)] 
                         hover:shadow-[0_0_40px_rgba(236,72,153,0.25)] transition-all duration-500"
            >
              {/* “ Quote */}
              <div className="flex items-start gap-3">
                <span className="text-pink-500 text-3xl font-bold leading-none">“</span>
                <p className="text-gray-300 leading-relaxed text-sm break-words whitespace-normal">
                  {t.quote}
                </p>
              </div>

              {/* 👩‍🎓 Student Info */}
              <div className="mt-6 border-t border-gray-700 pt-4 flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-pink-400/50 shadow-md"
                />
                <div className="flex flex-col min-w-0">
                  <p className="font-semibold text-pink-400 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400 leading-snug break-words whitespace-normal">
                    {t.course}
                  </p>
                </div>
              </div>

              {/* ⭐ Stars */}
              <div className="flex mt-3 text-yellow-400 text-sm">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
