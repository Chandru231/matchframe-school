import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

/* =========================================================
   🎬 MatchFrame Editing School — Footer (Clean + Left Lines)
   ========================================================= */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a0a12] text-gray-300 pt-24 pb-12 md:pb-16">
      {/* Decorative Gradient Layers */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-r from-purple-700/10 to-pink-700/10 transform -skew-y-3 origin-top-left"></div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 via-pink-900/5 to-transparent"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-14 items-start text-center md:text-left">
        {/* =========================================================
           🔹 Left Column — Logo & About
           ========================================================= */}
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-3 mb-5 justify-center md:justify-start">
            <img
              src="/images/logo1.png"
              alt="MatchFrame Logo"
              className="w-14 h-14 drop-shadow-lg"
            />
            <div>
              <h3 className="text-2xl font-extrabold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                MATCHFRAME
              </h3>
              <p className="text-sm text-gray-400">Editing School Bangalore</p>
            </div>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto md:mx-0 mt-7">
            Bangalore’s premier video editing institute. <br />
            Transform your passion into a professional career.
          </p>

          {/* Social Links */}
          <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
            {[
              { icon: "fa-instagram", color: "#e1306c" },
              { icon: "fa-youtube", color: "#ff0000" },
              { icon: "fa-whatsapp", color: "#25D366" },
            ].map((s, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                style={{ color: s.color }}
              >
                <i className={`fab ${s.icon} text-xl`} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* =========================================================
           🔸 Right Column — Links & Contact
           ========================================================= */}
        <div className="grid sm:grid-cols-3 gap-10 justify-center md:justify-start text-center md:text-left">
          {/* Quick Links */}
          <FooterColumn
            title="Quick Links"
            items={["Our Courses", "Success Stories", "FAQ", "Book Consultation"]}
          />

          {/* Popular Courses */}
          <FooterColumn
            title="Popular Courses"
            items={[
              "Advanced Diploma",
              "Color Grading",
              "Premiere Pro",
              "Professional Diploma",
            ]}
          />

         {/* Contact Us */}
<div className="flex flex-col items-center md:items-start">
  {/* ✅ Matching underline and structure */}
  <div className="relative w-fit md:w-auto">
    <h4
      className="footer-title text-center md:text-left text-pink-400 font-semibold"
      style={{
        display: "inline-block",
        position: "relative",
        paddingBottom: "8px",
      }}
    >
      Contact Us
      <span
        className="absolute bottom-0 left-1/2 md:left-0 w-16 h-[2px] bg-gradient-to-r from-purple-400 to-pink-500 rounded-full transform -translate-x-1/2 md:translate-x-0"
      />
    </h4>
  </div>

  <ul className="mt-6 space-y-3 text-sm text-center md:text-left">
    <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3 text-gray-400">
      <MapPin className="text-purple-400 w-5 h-5 flex-shrink-0 mt-1" />
      <span>
        Unit #309, 3rd Floor, No. 77/A, Workafella, <br />
        Jyothi Nivas College Road, Koramangala, <br />
        Bangalore, Karnataka 560095
      </span>
    </li>
    <li className="flex justify-center md:justify-start items-center gap-3">
      <Phone className="text-purple-400 w-5 h-5" />
      +91 96324 06669
    </li>
    <li className="flex justify-center md:justify-start items-center gap-3">
      <Mail className="text-purple-400 w-5 h-5" />
      editingschoolbengaluru@gmail.com
    </li>
  </ul>

  <motion.a
    whileHover={{ scale: 1.05 }}
    href="https://maps.google.com/?q=MatchFrame+Editing+School+Bangalore"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-6 px-6 py-3 rounded-full bg-gradient-to-r 
               from-purple-500 to-pink-500 text-white font-medium 
               shadow-[0_0_20px_rgba(192,132,252,0.3)] hover:shadow-purple-500/40 transition"
  >
    Get Directions
  </motion.a>
</div>

        </div>
      </div>

      {/* Bottom Divider */}
      <div className="relative z-10 border-t border-white/10 mt-16 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} MatchFrame Editing School · All Rights Reserved
      </div>
    </footer>
  );
}

/* =========================================================
   🧩 Reusable Footer Column Component
   ========================================================= */
function FooterColumn({ title, items }) {
  return (
    <div className="flex flex-col items-center md:items-start w-full">
      {/* Title + line */}
      <div className="relative w-fit md:w-auto">
        <h4
          className="footer-title text-center md:text-left text-pink-400 font-semibold"
          style={{
            display: "inline-block",
            position: "relative",
            paddingBottom: "8px",
          }}
        >
          {title}
          {/* Line centers on mobile, left on desktop */}
          <span
            className="absolute bottom-0 left-1/2 md:left-0 w-16 h-[2px] bg-gradient-to-r from-purple-400 to-pink-500 rounded-full transform -translate-x-1/2 md:translate-x-0"
          />
        </h4>
      </div>

      {/* Links */}
      <ul className="mt-6 space-y-3 w-full">
        {items.map((item, i) => (
          <motion.li
            key={i}
            whileHover={{ x: 6 }}
            className="relative cursor-pointer group text-gray-400 hover:text-pink-400 transition text-center md:text-left"
          >
            {item}
            {/* Hover underline – center on mobile, left on desktop */}
            <span
              className="absolute bottom-0 left-1/2 md:left-0 w-0 h-[2px] bg-gradient-to-r from-purple-400 to-pink-500 group-hover:w-1/2 transition-all duration-300 transform -translate-x-1/2 md:translate-x-0"
            ></span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
