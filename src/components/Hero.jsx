import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import GeometryCanvas from "./GeometryCanvas";
import DecryptText from "./DecryptText";

const Hero = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="min-h-screen flex flex-col justify-between pt-20 pb-10 relative isolate">
      <GeometryCanvas />

      {/* Header / Nav-like area */}
      <div className="flex justify-between items-start">
        <h2 className="text-sm font-bold tracking-widest font-mono text-black dark:text-white">
          HAMDAN.DEV
        </h2>
        <div className="text-right">
          <a
            href="https://github.com/Hamx2002"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm hover:underline font-mono text-black dark:text-white"
          >
            GITHUB
          </a>
          <a
            href="https://linkedin.com/in/hamx2002"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm hover:underline font-mono text-black dark:text-white"
          >
            LINKEDIN
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm md:text-base font-mono text-black dark:text-white mb-4 tracking-widest opacity-60"
        >
          PORTFOLIO · 2026
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-20 cursor-crosshair"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <h1 className="text-[12vw] leading-[0.9] font-black tracking-tighter uppercase font-['Share_Tech_Mono'] text-black dark:text-white transition-colors duration-100 flex flex-col">
            <DecryptText
              text="HAMDAN"
              active={isHovered}
              speed={50}
              className="block"
            />
            <DecryptText
              text="AHMAD"
              active={isHovered}
              speed={50}
              className="block"
            />
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-end"
        >
          <p className="text-lg md:text-xl font-light text-black dark:text-white max-w-md font-['Inter'] leading-tight">
            MERN Full Stack Developer building scalable, responsive web
            applications & RESTful APIs.
          </p>
          <div className="justify-self-start md:justify-self-end">
            <button className="border border-black dark:border-white px-6 py-3 rounded-full text-sm font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors flex items-center gap-2 font-mono text-black dark:text-white">
              DOWNLOAD CV <ArrowDown size={16} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden py-10 border-t border-black dark:border-white mt-20">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="whitespace-nowrap flex gap-8 text-4xl md:text-6xl font-black uppercase text-black dark:text-white"
        >
          <span>Software developer • UI/UX developer • </span>
          <span>Software developer • UI/UX developer • </span>
          <span>Software developer • UI/UX developer • </span>
          <span>Software developer • UI/UX developer • </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
