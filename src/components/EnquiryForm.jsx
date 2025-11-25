import { motion } from "framer-motion";

/* =========================================================
   📝 Enquiry Form — MatchFrame Editing School (Instant Load)
   ========================================================= */
export default function EnquiryForm() {
  return (
    <section className="relative bg-black text-white py-24 flex items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-black to-black blur-3xl" />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold">Start Your Journey</h2>

          <h3
            className="text-3xl md:text-4xl font-semibold mt-2 
                       bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 
                       bg-clip-text text-transparent"
          >
            We'll Help You Choose the Right Course
          </h3>

          <p className="text-gray-400 mt-4">
            Fill out the form below and our admissions counselors will get in touch within 24 hours.
          </p>
        </div>

        {/* Form */}
        <form
          className="bg-gradient-to-b from-zinc-900/50 to-zinc-800/30 
                     backdrop-blur-xl border border-purple-500/20 rounded-2xl 
                     p-8 shadow-[0_0_40px_rgba(139,92,246,0.2)]"
        >
          {/* Grid Inputs */}
          <div className="grid md:grid-cols-2 gap-6">
            <InputField label="Full Name *" placeholder="Enter your full name" type="text" />
            <InputField label="Email *" placeholder="your.email@example.com" type="email" />
            <InputField label="Phone Number *" placeholder="+91 XXXXX XXXXX" type="text" />

            <SelectField
              label="Experience Level *"
              options={[
                "Select experience",
                "Complete Beginner",
                "Some Experience",
                "Advanced/Professional",
              ]}
            />

            <SelectField
              label="Interested Course *"
              options={[
                "Select course",
                "Adobe Premiere Pro (50 days)",
                "DaVinci Resolve Color Grading (3 months)",
                "AVID Media Composer (3 months)",
                "Final Cut Pro (3 months)",
                "Advanced Diploma in Film & Video Editing (8 months)",
                "Professional Diploma (12 months + 3-month internship)",
              ]}
            />

            <SelectField
              label="Preferred Batch Timing *"
              options={[
                "Select timing",
                "Morning (8 AM – 12 PM)",
                "Afternoon (12 PM – 4 PM)",
                "Evening (4 PM – 8 PM)",
                "Flexible",
              ]}
            />

            <InputField label="Your Location *" placeholder="City/Area" type="text" />
          </div>

          {/* Checkbox */}
          <div className="mt-6 flex items-start gap-3">
            <input
              type="checkbox"
              id="placement"
              className="mt-1 h-4 w-4 text-purple-500 bg-black/50 border-gray-500 rounded focus:ring-2 focus:ring-purple-500"
            />
            <label htmlFor="placement" className="text-gray-300 text-sm">
              I’m looking for placement support
              <br />
              <span className="text-gray-500 text-xs">
                Get assistance in landing your dream job with our 100% placement support
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="w-full mt-8 py-3 rounded-full bg-gradient-to-r 
                       from-gray-100 via-gray-300 to-gray-500 
                       font-semibold text-black text-lg 
                       shadow-[0_0_25px_rgba(255,255,255,0.2)] 
                       hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] 
                       transition-all hover:scale-105"
          >
            Submit Inquiry
          </motion.button>

          <p className="text-gray-500 text-xs text-center mt-4">
            We respect your privacy. Your information is secure and will never be shared.
          </p>
        </form>
      </div>
    </section>
  );
}

/* =========================================================
   🧩 Reusable Input Field
   ========================================================= */
function InputField({ label, placeholder, type }) {
  return (
    <div>
      <label className="block text-sm text-gray-300 mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 
                   text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500"
      />
    </div>
  );
}

/* =========================================================
   🧩 Reusable Select Field
   ========================================================= */
function SelectField({ label, options }) {
  return (
    <div>
      <label className="block text-sm text-gray-300 mb-2">{label}</label>
      <select
        className="w-full bg-black/50 border border-gray-600 rounded-lg px-4 py-3 
                   text-gray-200 focus:outline-none focus:border-purple-500"
      >
        {options.map((option, i) => (
          <option key={i}>{option}</option>
        ))}
      </select>
    </div>
  );
}
