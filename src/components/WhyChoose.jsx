import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

/* =========================================================
   💎 Feature Cards
   ========================================================= */
const features = [
  {
    title: "1:1 Personalized Training",
    desc: "Get individual attention with customized learning paths tailored to your skill level and career goals.",
    icon: "👥",
    color: "from-sky-500/30 via-sky-600/20 to-transparent",
  },
  {
    title: "Offline Classes",
    desc: "Learn in a professional environment with hands-on experience and direct interaction with expert instructors.",
    icon: "📍",
    color: "from-pink-500/30 via-pink-600/20 to-transparent",
  },
  {
    title: "100% Placement Support",
    desc: "300+ students placed in 100+ companies. We prepare you for interviews and connect you with industry opportunities.",
    icon: "💼",
    color: "from-purple-500/30 via-purple-600/20 to-transparent",
  },
  {
    title: "State-of-the-Art Facilities",
    desc: "Edit on industry-standard Apple workstations in our cool, modern office with creative ambience.",
    icon: "🖥️",
    color: "from-cyan-500/30 via-cyan-600/20 to-transparent",
  },
];

/* =========================================================
   🎠 Main Carousel Component
   ========================================================= */
export default function WhyChooseCarousel() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile / tablet
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % features.length);
  const prev = () => setIndex((prev) => (prev - 1 + features.length) % features.length);

  // Auto-rotate every 3.5s
  useEffect(() => {
    const interval = setInterval(next, 3500);
    return () => clearInterval(interval);
  }, [index]);

  return (
    <section className="relative flex flex-col items-center justify-center bg-black py-24 overflow-hidden text-white">
      {/* ✨ Title */}
      <div className="text-center mb-16 z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Why Choose{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-500">
            MatchFrame
          </span>
        </h2>
        <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
          Explore the reasons why aspiring editors trust MatchFrame to transform their careers.
        </p>
      </div>

      {/* 🎞️ Carousel */}
      <div className="relative w-full flex justify-center items-center overflow-visible h-[480px] perspective-[1500px]">
        {/* Left Arrow (desktop only) */}
        {!isMobile && (
          <button
            onClick={prev}
            className="absolute left-10 bg-white/10 hover:bg-white/20 p-3 rounded-full border border-white/20 z-50 transition-all"
          >
            <ArrowLeft className="text-white w-6 h-6" />
          </button>
        )}

        {/* Cards */}
        <div className="relative w-full flex justify-center items-center">
          {features.map((feature, i) => {
            const offset = (i - index + features.length) % features.length;
            let translateX = 0,
              scale = 1,
              rotateY = 0,
              zIndex = 0,
              opacity = 1;

            if (offset === 0) {
              translateX = 0;
              scale = 1.1;
              rotateY = 0;
              zIndex = 50;
              opacity = 1;
            } else if (offset === 1 || offset === features.length - 1) {
              translateX = offset === 1 ? 280 : -280;
              scale = 0.9;
              rotateY = offset === 1 ? -20 : 20;
              zIndex = 30;
              opacity = 0.75;
            } else {
              translateX = offset === 2 ? 520 : -520;
              scale = 0.8;
              rotateY = offset === 2 ? -35 : 35;
              zIndex = 10;
              opacity = 0.3;
            }

            return (
              <TiltCard
                key={i}
                feature={feature}
                animate={{
                  x: translateX,
                  scale,
                  rotateY,
                  opacity,
                  zIndex,
                  transition: {
                    type: "spring",
                    stiffness: 160,
                    damping: 22,
                    mass: 0.6,
                    duration: 0.35,
                  },
                }}
                next={next}
                prev={prev}
                isMobile={isMobile}
              />
            );
          })}
        </div>

        {/* Right Arrow (desktop only) */}
        {!isMobile && (
          <button
            onClick={next}
            className="absolute right-10 bg-white/10 hover:bg-white/20 p-3 rounded-full border border-white/20 z-50 transition-all"
          >
            <ArrowRight className="text-white w-6 h-6" />
          </button>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   🎴 Card Component (with faster mobile swipe)
   ========================================================= */
function TiltCard({ feature, animate, next, prev, isMobile }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      drag={isMobile ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.5} // increased elasticity for smoother touch
      dragMomentum={true}
      onDragEnd={(e, info) => {
        // ✅ more sensitive swipe detection
        const swipePower = Math.abs(info.offset.x) * info.velocity.x;
        if (Math.abs(swipePower) > 180) {
          info.offset.x < 0 ? next() : prev();
        }
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        zIndex: animate.zIndex,
        touchAction: "none", // prevents scroll conflict
      }}
      animate={animate}
      transition={{
        type: "spring",
        stiffness: 160,
        damping: 20,
        mass: 0.6,
      }}
      onMouseMove={!isMobile ? handleMouseMove : undefined}
      onMouseLeave={!isMobile ? handleMouseLeave : undefined}
      whileHover={!isMobile ? { scale: 1.1 } : {}}
      className={`absolute w-[300px] md:w-[320px] h-[400px] bg-gradient-to-b ${feature.color} 
                  backdrop-blur-xl rounded-3xl p-8 border border-gray-700/40 
                  flex flex-col items-center justify-between text-center transition-all duration-700 select-none`}
    >
      {/* 🌀 Icon */}
      <div className="w-16 h-16 flex items-center justify-center text-3xl text-white rounded-2xl bg-white/10 mb-4 shadow-md">
        {feature.icon}
      </div>

      {/* 🧠 Text */}
      <h3 className="text-lg font-bold">{feature.title}</h3>
      <p className="text-gray-300 text-sm mt-2 leading-relaxed">{feature.desc}</p>

      {/* 🔘 Button */}
      <motion.button
        whileHover={{
          scale: 1.08,
          backgroundColor: "#f3f3f3",
          color: "#000",
          boxShadow: "0 0 25px rgba(200,200,200,0.3)",
        }}
        className="mt-5 px-5 py-2 rounded-xl bg-gray-200/90 text-black font-semibold transition-all duration-500"
      >
        Learn More
      </motion.button>
    </motion.div>
  );
}
