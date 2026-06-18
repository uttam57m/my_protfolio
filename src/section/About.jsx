import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

const About = () => {
  const glow = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-[0.15] blur-[140px]",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]",
  ];

  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center relative bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        {glow.map((c, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse ${c}`}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 py-20">
        <motion.div
          className="flex flex-col md:flex-row items-center gap-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {/* Profile Image */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="
              relative
              w-[180px] h-[180px]
              md:w-[260px] md:h-[260px]
              rounded-2xl
              overflow-hidden
              shadow-2xl
              border border-[#1cd8d2]
            "
          >
            <img
              src={profile}
              alt="profile"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>

          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h2
              className="
                text-4xl sm:text-5xl lg:text-6xl
                font-extrabold tracking-tight
                bg-clip-text text-transparent
                bg-gradient-to-r
                from-[#1cd8d2]
                via-[#00bf8f]
                to-[#1cd8d2]
              "
            >
              Uttam Kumar
            </h2>

            <h3 className="mt-4 text-xl md:text-2xl font-semibold text-gray-300">
              Full Stack Web Developer
            </h3>

            <p className="mt-6 text-gray-400 leading-relaxed max-w-2xl">
              I am a passionate Full Stack Web Developer focused on building
              modern, responsive, and user-friendly web applications. I enjoy
              working with React, JavaScript, Tailwind CSS, Node.js, and
              MongoDB to create fast and scalable digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="px-6 py-3 rounded-lg bg-[#1cd8d2] text-black font-semibold hover:scale-105 transition">
                Download CV
              </button>

              <button className="px-6 py-3 rounded-lg border border-[#1cd8d2] hover:bg-[#1cd8d2]/10 transition">
                Contact Me
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;