import { motion } from "framer-motion";

/* =========================================================
   🎥 DATA: Mentors & Awards
   ========================================================= */
const mentors = [
  {
    name: "P R Soundarraj",
    title: "Co-Founder & Mentor",
    location: "MatchFrame Bangalore",
    desc: "A veteran film editor with over 25 years of experience and 125+ films in Kannada cinema. He has shaped the editing landscape of South Indian cinema with technical precision and narrative sensibility.",
    image: "/images/founder1.jpg",
    highlight: [
      "Recognized by IMDB",
      "Indywood Excellence Award (2017)",
      "Karnataka State Award (2012)",
    ],
    color: "from-pink-500 to-purple-500",
  },
  {
    name: "Madan Ganesh",
    title: "Co-Founder & Film Editor",
    location: "MatchFrame Chennai",
    desc: "Accomplished Tamil film editor and educator with over a decade of experience. Founder of MatchFrame Editing School, bridging the gap between academics and film industry standards.",
    image: "/images/founder1.jpg",
    highlight: [
      "Founder – MatchFrame Editing School (2016)",
      "Special Mention Best Editor Award – Lubber Pandhu",
      "Active Film Editor – Tamil Film Industry",
    ],
    color: "from-orange-500 to-pink-500",
  },
];

const awards = [
  "Karnataka State Film Award",
  "Indywood Excellence Award",
  "Asianet Cauvery Award",
  "Aryabhata Award",
  "Veeraswamy Memorial Award",
  "Hello Gandhinagar Award",
  "Aragani Reader’s Choice Award",
  "Special Mention Best Editor Award",
];

/* =========================================================
   🌟 COMPONENT
   ========================================================= */
export default function AboutFloatingCinematic() {
  return (
    <section className="relative min-h-screen bg-black text-white py-28 overflow-hidden">

      {/* 🔮 Background Lighting */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-purple-700/40 via-pink-500/25 to-orange-300/25 blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[900px] h-[900px] bg-gradient-to-tr from-blue-700/25 via-cyan-400/15 to-green-300/10 blur-[180px]" />
      </div>

      {/* =========================================================
         🏷️ SECTION HEADER
         ========================================================= */}
      <div className="relative z-10 text-center mb-28">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl font-extrabold"
        >
          Meet Our{" "}
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent animate-gradient">
            Founders
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gray-400 mt-3"
        >
          Visionaries who’ve redefined film editing education in India.
        </motion.p>
      </div>

      {/* =========================================================
         🎬 MENTORS SECTION
         ========================================================= */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-40 px-6">
        {mentors.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 120, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className={`relative flex flex-col md:flex-row items-center gap-12 ${
              i % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* 🌀 Floating Portrait */}
            <motion.div
              whileHover={{
                rotateY: i % 2 === 0 ? 10 : -10,
                rotateX: -5,
                scale: 1.05,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className={`relative w-[250px] h-[250px] md:w-[300px] md:h-[300px] rounded-full bg-gradient-to-tr ${m.color} p-[3px]`}
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent blur-3xl rounded-full" />
              <img
                src={m.image}
                alt={m.name}
                className="w-full h-full object-cover rounded-full"
              />
            </motion.div>

            {/* 🧠 Mentor Details */}
            <div className="max-w-lg space-y-4">
              <h3 className="text-2xl font-bold">{m.name}</h3>
              <p className="text-sm text-purple-300 font-medium">{m.title}</p>
              <p className="text-xs text-gray-400">{m.location}</p>
              <p className="text-gray-300 text-sm leading-relaxed">{m.desc}</p>

              <ul className="text-sm text-gray-400 mt-3 space-y-1 list-disc list-inside">
                {m.highlight.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* =========================================================
         🏆 AWARDS SECTION
         ========================================================= */}
      <div className="relative z-10 mt-40 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-semibold mb-12"
        >
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
            Industry Awards & Achievements
          </span>
        </motion.h3>

        <div className="relative flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
          {awards.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
              whileHover={{
                scale: 1.1,
                boxShadow: "0 0 30px rgba(255, 200, 100, 0.3)",
              }}
              className="px-5 py-3 rounded-full border border-yellow-400/30 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 text-sm text-gray-200 backdrop-blur-2xl"
            >
              🏆 {a}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
