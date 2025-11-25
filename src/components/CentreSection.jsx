import { motion } from "framer-motion";

/* =========================================================
   🏫 MatchFrame Centres Showcase — Instant Load Version
   ========================================================= */
export default function CentresShowcase() {
  const centres = [
    {
      src: "/images/centre4.jpg",
      name: "Indiranagar Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+Indiranagar",
    },
    {
      src: "/images/centre4.jpg",
      name: "Koramangala Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+Koramangala",
    },
    {
      src: "/images/centre4.jpg",
      name: "HSR Layout Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+HSR+Layout",
    },
    {
      src: "/images/centre4.jpg",
      name: "Whitefield Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+Whitefield",
    },
    {
      src: "/images/centre4.jpg",
      name: "BTM Layout Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+BTM+Layout",
    },
    {
      src: "/images/centre4.jpg",
      name: "Jayanagar Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+Jayanagar",
    },
    {
      src: "/images/centre4.jpg",
      name: "Hebbal Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+Hebbal",
    },
    {
      src: "/images/centre4.jpg",
      name: "RT Nagar Branch",
      link: "https://maps.google.com/?q=MatchFrame+Editing+School+RT+Nagar",
    },
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden 
                 bg-gradient-to-b from-[#0a0a0f] via-[#0b0018] to-[#000]"
    >
      {/* 🌈 Background Glows */}
      <motion.div
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-purple-700/10 blur-[180px] rounded-full"
        animate={{ x: [0, 60, -60, 0], y: [0, -40, 40, 0] }}
        transition={{ repeat: Infinity, duration: 25, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-pink-700/10 blur-[200px] rounded-full"
        animate={{ x: [0, -50, 50, 0], y: [0, 40, -40, 0] }}
        transition={{ repeat: Infinity, duration: 30, ease: "easeInOut" }}
      />

      {/* 🏷️ Header (instant visible) */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-extrabold 
                       bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 
                       bg-clip-text text-transparent">
          Our Centres in Bangalore
        </h2>
        <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
          Step into our creative editing studios — modern, vibrant, and built for professionals.
        </p>
      </div>

      {/* 🏙️ Centres Grid */}
      <div
        className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                   gap-10 px-8 max-w-7xl"
      >
        {centres.map((centre, i) => (
          <motion.a
            key={i}
            href={centre.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.08,
              rotateY: 5,
              rotateX: -3,
              boxShadow: "0 25px 60px rgba(192,132,252,0.25)",
            }}
            transition={{ type: "spring", stiffness: 150, damping: 10 }}
            className="relative group rounded-2xl overflow-hidden border border-white/10 
                       backdrop-blur-sm bg-white/5 hover:bg-white/10 
                       transition-all duration-500 cursor-pointer"
          >
            {/* 🖼️ Image */}
            <motion.img
              src={centre.src}
              alt={centre.name}
              className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* 🎨 Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent 
                            opacity-60 group-hover:opacity-80 transition duration-500" />

            {/* 🏷️ Branch Name */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
              <h3 className="text-white font-semibold text-lg tracking-wide 
                             group-hover:text-pink-400 transition-colors">
                {centre.name}
              </h3>
            </div>

            {/* 💡 Glow Border */}
            <motion.div
              className="absolute inset-0 border border-transparent rounded-2xl"
              whileHover={{
                borderColor: "rgba(192,132,252,0.6)",
                boxShadow: "0 0 25px rgba(192,132,252,0.2)",
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        ))}
      </div>

      {/* 🩶 Bottom Fade */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
