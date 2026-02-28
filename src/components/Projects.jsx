import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "FARE_FLOW",
    category: "TRANSIT / REACT",
    year: "2024",
    description: "Automatic Fare Collection in Public Transport",
  },
  {
    id: "02",
    title: "STUDIO_AI",
    category: "CONTENT / MERN",
    year: "2025",
    description: "AI Content Creation Studio",
  },
  {
    id: "03",
    title: "SPENDLENS",
    category: "FINANCE / MERN",
    year: "2025",
    description: "Expense Tracker Application",
  },
  {
    id: "04",
    title: "MAIL_PULSE",
    category: "PRODUCTIVITY / AI",
    year: "2026",
    description: "Intelligent Email Reminder App",
  },
];

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth follow
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <section
      className="py-20 border-t border-black dark:border-white relative"
      onMouseMove={handleMouseMove}
    >
      <div className="px-4 mb-8 flex justify-between items-baseline">
        <h2 className="text-xs font-mono tracking-tighter">
          SELECTED_WORKS //
        </h2>
        <span className="text-xs font-mono tracking-tighter">INDEX_2026</span>
      </div>

      <div className="flex flex-col">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group border-t border-black dark:border-white py-12 px-4 flex justify-between items-baseline cursor-none hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-0"
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <span className="font-mono text-xl mr-8 opacity-50 group-hover:opacity-100">
              {project.id}
            </span>
            <h3 className="text-4xl md:text-8xl font-black font-['Share_Tech_Mono'] uppercase tracking-tighter group-hover:ml-4 transition-all">
              {project.title}
            </h3>
            <div className="hidden md:flex flex-col text-right items-end">
              <span className="font-mono text-xs">{project.category}</span>
              <span className="font-mono text-xs opacity-50">
                {project.year}
              </span>
            </div>
            <ArrowUpRight className="block md:hidden" />
          </div>
        ))}
      </div>

      {/* Floating Reveal Image / Block */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          top: -150, // offset to center on cursor
          left: -200,
        }}
        className="fixed z-50 pointer-events-none hidden md:block overflow-hidden bg-white dark:bg-black border border-black dark:border-white w-[400px] h-[300px]"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{
          opacity: hoveredProject ? 1 : 0,
          scale: hoveredProject ? 1 : 0.5,
        }}
      >
        {/* Placeholder graphic for now - mimicking a dithered image or technical schematic */}
        <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-50 grayscale contrast-200"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h4 className="font-mono text-xl bg-black text-white dark:bg-white dark:text-black p-2">
            VIEW_CASE_{hoveredProject}
          </h4>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
