import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Courses", href: "#courses" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  // ✅ Detect scroll and toggle navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Hide navbar when scrolled past hero section
      if (currentY > window.innerHeight * 0.7) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* 🎥 Brand Logo + Name */}
<motion.a
  href="#home"
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  className="flex items-center gap-3 text-xl md:text-2xl font-extrabold tracking-wide font-['Montserrat']"
>
  {/* 🖼️ Logo Image */}
  <img
    src="/images/logo.png"   // ✅ your logo path here
    alt="MatchFrame Logo"
    className="w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-lg"
  />
<span className="font-poppins font-extrabold tracking-tight">
  <span className="text-white">MatchFrame</span>
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 ml-2.5">
     Editing School
  </span>
</span>



</motion.a>

        {/* 🌐 Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative text-sm text-gray-200 hover:text-[#38bdf8] font-medium tracking-wide"
            >
              {link.name}
              <motion.span
                className="absolute left-0 bottom-0 h-[2px] w-full bg-[#38bdf8] origin-left scale-x-0"
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        {/* 📱 Mobile Toggle */}
        <button
          className="md:hidden text-gray-200 hover:text-[#38bdf8] transition"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/50 backdrop-blur-md border-t border-[#38bdf8]/20"
          >
            <div className="flex flex-col items-center gap-5 py-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                  className="text-gray-200 hover:text-[#38bdf8] text-base font-medium"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
