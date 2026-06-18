import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

import { FaJava, FaReact } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFastapi,
  SiPython,
  SiDocker,
  SiMongodb,
  SiAngular,
} from "react-icons/si";
import { DiNodejsSmall } from "react-icons/di";

const Skills = () => {
  const skills = [
    { icon: <FaJava />, name: "Java" },
    { icon: <FaReact />, name: "React" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiFastapi />, name: "FastAPI" },
    { icon: <SiPython />, name: "Python" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <DiNodejsSmall />, name: "Node.js" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiAngular />, name: "Angular" },
  ];

  const repeated = [...skills, ...skills];

  const [dir, setDir] = useState(-1);
  const [active, setActive] = useState(false);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);

  const x = useMotionValue(0);

  // Detect when section is visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(
          entry.isIntersecting &&
          entry.intersectionRatio > 0.1
        );
      },
      {
        threshold: [0.1],
      }
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  // Scroll direction control
  useEffect(() => {
    if (!active) return;

    const onWheel = (e) => {
      setDir(e.deltaY > 0 ? -1 : 1);
    };

    const onTouchStart = (e) => {
      touchY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (touchY.current == null) return;

      const delta =
        e.touches[0].clientY - touchY.current;

      setDir(delta > 0 ? 1 : -1);

      touchY.current = e.touches[0].clientY;
    };

    window.addEventListener("wheel", onWheel, {
      passive: true,
    });

    window.addEventListener(
      "touchstart",
      onTouchStart,
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      onTouchMove,
      { passive: true }
    );

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener(
        "touchstart",
        onTouchStart
      );
      window.removeEventListener(
        "touchmove",
        onTouchMove
      );
    };
  }, [active]);

  // Infinite animation
  useEffect(() => {
    let frameId;

    let last = performance.now();

    const SPEED = 80;

    const tick = (now) => {
      const dt = (now - last) / 1000;

      last = now;

      let next =
        x.get() + SPEED * dir * dt;

      const loop =
        trackRef.current?.scrollWidth / 2 || 0;

      if (loop) {
        if (next <= -loop) next += loop;
        if (next >= 0) next -= loop;
      }

      x.set(next);

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () =>
      cancelAnimationFrame(frameId);
  }, [dir, x]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen w-full flex flex-col items-center justify-center relative bg-black text-white overflow-hidden px-4"
    >
      {/* Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="
          absolute top-1/4 left-0
          w-[300px] h-[300px]
          rounded-full
          bg-gradient-to-r
          from-[#302b63]
          via-[#00bf8f]
          to-[#1cd8d2]
          opacity-20
          blur-[120px]
          animate-pulse
        "
        />

        <div
          className="
          absolute bottom-1/4 right-0
          w-[300px] h-[300px]
          rounded-full
          bg-gradient-to-r
          from-[#302b63]
          via-[#00bf8f]
          to-[#1cd8d2]
          opacity-20
          blur-[120px]
          animate-pulse
        "
        />
      </div>

      {/* Heading */}
      <motion.h2
        className="
        text-4xl sm:text-5xl font-bold
        bg-clip-text text-transparent
        bg-gradient-to-r
        from-[#1cd8d2]
        via-[#00bf8f]
        to-[#302b63]
        z-10
      "
        initial={{ opacity: 0, y: -30 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        My Skills
      </motion.h2>

      <motion.p
        className="mt-3 mb-12 text-white/80 text-center z-10"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
          delay: 0.2,
        }}
        viewport={{ once: true }}
      >
        Modern Applications | Modern Technologies
      </motion.p>

      {/* Infinite Marquee */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          ref={trackRef}
          className="flex gap-12 text-[#1cd8d2]"
          style={{
            x,
            whiteSpace: "nowrap",
            willChange: "transform",
          }}
        >
          {repeated.map((skill, index) => (
            <div
              key={index}
              className="
                flex flex-col items-center
                gap-3
                min-w-[120px]
              "
              title={skill.name}
              aria-label={skill.name}
            >
              <span
                className="
                  text-6xl
                  hover:scale-125
                  transition-transform
                  duration-300
                "
              >
                {skill.icon}
              </span>

              <p className="text-sm text-white">
                {skill.name}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;