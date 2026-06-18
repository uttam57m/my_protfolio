import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Expraince = () => {
  const exprence = [
    {
      role: "Web Developer",
      company: "Brain Mentor",
      duration: "2022",
      description: "Build Application",
    },
    {
      role: "Web Developer",
      company: "Brain Mentor",
      duration: "2022",
      description: "Build Application",
    },
    {
      role: "Web Developer",
      company: "Brain Mentor",
      duration: "2022",
      description: "Build Application",
    },
  ];

  function Exprince({
    exp,
    idx,
    start,
    end,
    scrollYProgress,
    layout,
  }) {
    const scale = useTransform(
      scrollYProgress,
      [start, end],
      [0, 1]
    );

    const opacity = useTransform(
      scrollYProgress,
      [start, end],
      [0, 1]
    );

    const y = useTransform(
      scrollYProgress,
      [start, end],
      [idx % 2 === 0 ? 30 : -30, 0]
    );

    const x = useTransform(
      scrollYProgress,
      [start, end],
      [-24, 0]
    );

    if (layout === "desktop") {
      return (
        <div className="relative flex flex-1 justify-center min-w-0">
          <motion.div
            className="z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(225,255,225,0.1)]"
            style={{ scale, opacity }}
          />

          <motion.div
            className={`absolute ${
              idx % 2 === 0 ? "-top-8" : "-bottom-8"
            } w-[3px] bg-white`}
            style={{
              height: 40,
              opacity,
            }}
          />

          <motion.article
            className={`absolute ${
              idx % 2 === 0 ? "bottom-12" : "top-12"
            } bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-7 w-[320px] shadow-lg`}
            style={{
              opacity,
              y,
              x,
              maxWidth: "90vw",
            }}
            transition={{
              duration: 0.4,
              delay: idx * 0.15,
            }}
          >
            <h3 className="text-xl font-semibold break-words">
              {exp.role}
            </h3>

            <p className="text-md text-gray-400 mb-3">
              {exp.company} | {exp.duration}
            </p>

            <p className="text-md text-gray-300 break-words">
              {exp.description}
            </p>
          </motion.article>
        </div>
      );
    }

    return (
      <div className="relative flex items-start">
        <motion.div
          className="absolute -left-[14px] top-3 z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(225,255,225,0.1)]"
          style={{
            scale,
            opacity,
          }}
        />

        <motion.article
          className="bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-5 w-[90vw] max-w-sm ml-6 shadow-lg"
          style={{ opacity, x }}
          transition={{
            duration: 0.4,
            delay: idx * 0.15,
          }}
        >
          <h3 className="text-lg font-semibold break-words">
            {exp.role}
          </h3>

          <p className="text-sm text-gray-400 mb-2 break-words">
            {exp.company} | {exp.duration}
          </p>

          <p className="text-sm text-gray-300 break-words">
            {exp.description}
          </p>
        </motion.article>
      </div>
    );
  }

  const sceenRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () =>
      setIsMobile(window.innerWidth < 768);

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () =>
      window.removeEventListener(
        "resize",
        checkMobile
      );
  }, []);

  const SCEN_HEIGHT_VH = isMobile
    ? 160 * exprence.length
    : 120 * exprence.length;

  const { scrollYProgress } = useScroll({
    target: sceenRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(
    () =>
      exprence.map(
        (_, i) => (i + 1) / exprence.length
      ),
    [exprence.length]
  );

  const lineSize = useTransform(
    scrollYProgress,
    (v) => `${v * 100}%`
  );

  return (
    <section
      id="exprance"
      className="relative text-white"
    >
      <div
        ref={sceenRef}
        style={{
          height: `${SCEN_HEIGHT_VH}vh`,
          minHeight: "120vh",
        }}
        className="relative"
      >
        <div className="sticky top-0 h-screen flex flex-col">
          <h2 className="text-4xl sm:text-5xl font-semibold mt-5 text-center">
            Experience
          </h2>

          <div className="flex flex-1 items-center justify-center px-6 pb-10">
            {!isMobile && (
              <div className="relative w-full max-w-7xl">
                <div className="relative h-[6px] bg-white/15 rounded">
                  <motion.div
                    className="absolute left-0 top-0 h-[6px] bg-white rounded origin-left"
                    style={{ width: lineSize }}
                  />
                </div>

                <div className="relative flex justify-between mt-0">
                  {exprence.map((exp, idx) => (
                    <Exprince
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={
                        idx === 0
                          ? 0
                          : thresholds[idx - 1]
                      }
                      end={thresholds[idx]}
                      scrollYProgress={
                        scrollYProgress
                      }
                      layout="desktop"
                    />
                  ))}
                </div>
              </div>
            )}

            {isMobile && (
              <div className="relative w-full max-w-md">
                <div className="absolute left-0 top-0 w-[6px] h-full bg-white/15 rounded">
                  <motion.div
                    className="absolute top-0 left-0 w-[6px] bg-white rounded origin-top"
                    style={{ height: lineSize }}
                  />
                </div>

                <div className="relative flex flex-col gap-10 ml-10 mt-6 pb-28">
                  {exprence.map((exp, idx) => (
                    <Exprince
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={
                        idx === 0
                          ? 0
                          : thresholds[idx - 1]
                      }
                      end={thresholds[idx]}
                      scrollYProgress={
                        scrollYProgress
                      }
                      layout="mobile"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expraince;