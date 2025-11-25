import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

/* =========================================================
   🎬 Cinematic Directions Section
   ========================================================= */
export default function CinematicFullMapDirections() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden text-white">
      {/* -------------------- 🗺️ Animated Map Background -------------------- */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.iframe
            title="Matchframe Editing School Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.251663912125!2d77.60989747468363!3d12.888557087419984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15d64b60b10f%3A0x74e02487f0b981b8!2sMatchframe%20Editing%20School%20Bangalore!5e0!3m2!1sen!2sin!4v1709113177353!5m2!1sen!2sin"
            className="absolute w-[120%] h-[120%] border-none brightness-[55%] contrast-125 grayscale-[15%] saturate-[120%]"
            style={{ top: "-10%", left: "-10%" }}
            animate={{
              x: ["0%", "-10%", "10%", "0%"],
              y: ["0%", "5%", "-5%", "0%"],
            }}
            transition={{
              duration: 50,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror",
            }}
          />
        </div>
      </motion.div>

      {/* -------------------- 🌌 Cinematic Overlay Effects -------------------- */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,200,0.15),transparent_60%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.08),transparent_70%)]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "mirror",
        }}
      />

      {/* -------------------- Gradient Fades -------------------- */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0f2027] to-transparent z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0f2027] to-transparent z-10" />

      {/* =========================================================
         🧊 Floating Foreground Content
         ========================================================= */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl font-extrabold mb-6 
                     bg-gradient-to-r from-teal-300 to-lime-400 bg-clip-text text-transparent drop-shadow-lg"
        >
          Visit Our Editing School
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-gray-200 text-lg md:text-xl max-w-2xl mb-12"
        >
          Explore our creative space located in{" "}
          <span className="text-teal-300">Koramangala, Bangalore</span> — the
          heart of film and digital editing excellence.
        </motion.p>

        {/* -------------------- Info Grid -------------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.3,
          }}
          className="grid md:grid-cols-3 gap-6 md:gap-10 bg-black/40 backdrop-blur-xl 
                     border border-teal-500/20 rounded-3xl p-8 
                     shadow-[0_0_50px_rgba(0,255,200,0.2)] w-full max-w-6xl"
        >
          <InfoCard
            icon={<MapPin className="w-6 h-6 text-teal-300" />}
            title="Our Address"
            text={`Unit #309, 3rd Floor, Workafella, Jyothi Nivas College Road, 
Koramangala, Bangalore 560095`}
            delay={0.1}
          />

          <InfoCard
            icon={<Clock className="w-6 h-6 text-emerald-300" />}
            title="Working Hours"
            text={`Mon–Fri: 8 AM – 8 PM
Sat: 8 AM – 4 PM
Sun: Closed`}
            delay={0.2}
          />

          <InfoCard
            icon={<Phone className="w-6 h-6 text-lime-300" />}
            title="Contact"
            text={`+91 96324 06669
admissions@matchframe.in`}
            delay={0.3}
          />
        </motion.div>

        {/* -------------------- Button -------------------- */}
        <motion.a
          href="https://www.google.com/maps/place/Matchframe+Editing+School+Bengaluru/@12.9324674,77.6114907,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1585275e0b65:0xffa0e171b577b67b!8m2!3d12.9324674!4d77.6140656!16s%2Fg%2F11yh31g611"
          target="_blank"
          whileHover={{
            scale: 1.08,
            boxShadow: "0 0 50px rgba(0,255,200,0.4)",
            backgroundPosition: "100% 0%",
          }}
          transition={{ duration: 0.4 }}
          className="mt-12 inline-flex items-center gap-3 px-10 py-4 
                     bg-gradient-to-r from-teal-500 via-emerald-400 to-lime-400 
                     text-lg font-semibold rounded-full shadow-[0_0_30px_rgba(0,255,200,0.3)] 
                     bg-[length:200%_auto] hover:bg-[position:100%_center] transition-all"
        >
          Get Directions
          <Navigation className="w-5 h-5" />
        </motion.a>
      </div>
    </section>
  );
}

/* =========================================================
   📍 Reusable Info Card
   ========================================================= */
function InfoCard({ icon, title, text, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="bg-[#0f2027]/70 rounded-2xl p-6 border border-teal-500/30 
                 hover:border-lime-400/50 hover:shadow-[0_0_40px_rgba(0,255,200,0.2)] transition-all"
    >
      <div className="flex items-center justify-center mb-4">
        <div className="p-3 bg-black/60 rounded-xl border border-teal-400/30">
          {icon}
        </div>
      </div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-300 text-sm whitespace-pre-line leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
}
