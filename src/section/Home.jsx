import { useEffect, useMemo, useState } from "react";
import ParticleBackground from "../componants/ParticalBackground";
import { motion } from "framer-motion";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";
import avoter from "../assets/avoter.png";

const socials = [
  { Icon: FaTwitter, label: "X", href: "https://twitter.com" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com" },
];

const glowVariants = {
  initial: { scale: 1, y: 0 },
  hover: {
    scale: 1.2,
    y: -3,
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { scale: 0.95, y: 0 },
};

const Home = () => {
  const roles = useMemo(() => ["web developer", "software developer"], []);

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];

    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex((v) => v + 1);
      } else if (!deleting && subIndex === current.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && subIndex > 0) {
        setSubIndex((v) => v - 1);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((p) => (p + 1) % roles.length);
      }
    }, deleting ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  return (
    <section className="w-full min-h-screen bg-black overflow-hidden relative">
      <ParticleBackground />

      {/* GRID */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center text-center lg:text-left">

          <motion.div
            className="mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white min-h-[1.6em]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>{roles[index].substring(0, subIndex)}</span>

            <span
              className="inline-block w-[2px] ml-1 bg-white animate-pulse"
              style={{ height: "1em" }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            Hello I'm <br />
            <span className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-8xl">
              Uttam Kumar
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Mollitia sit aliquam dolorum magni quas.
          </motion.p>

          {/* BUTTONS (UNCHANGED) */}
          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <a href="#" className="px-6 py-3 rounded-full font-medium text-lg text-white
              bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]
              shadow-lg hover:scale-105 transition-all">
              View My Project
            </a>

            <a href="#" className="px-6 py-3 rounded-full text-lg font-medium text-black
              bg-white hover:bg-gray-200 shadow-lg hover:scale-105 transition-all">
              View My Resume
            </a>
          </motion.div>

          {/* SOCIALS */}
          <div className="mt-10 flex gap-5 text-2xl md:text-3xl justify-center lg:justify-start">
            {socials.map(({ Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                variants={glowVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className="text-gray-300"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (RESPONSIVE FIX ONLY) */}
        <div className="relative flex justify-center items-center mt-10 lg:mt-0">

          {/* GLOW */}
          <div
            className="absolute"
            style={{
              width: "clamp(250px, 40vw, 420px)",
              height: "clamp(250px, 40vw, 420px)",
              borderRadius: "50%",
              filter: "blur(38px)",
              opacity: 0.32,
              background:
                "conic-gradient(from 0deg, #1cd8d2, #00bf8f, #302b63, #1cd8d2)",
            }}
          />

          {/* IMAGE */}
          <motion.img
            src={avoter}
            alt="uttam"
            className="w-[70%] sm:w-[60%] md:w-[50%] lg:w-[90%] h-auto object-contain relative z-10"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          />
        </div>

      </div>
    </section>
  );
};

export default Home;