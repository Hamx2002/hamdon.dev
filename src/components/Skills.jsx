import React, { useState } from "react";
import { motion } from "framer-motion";
import DecryptText from "./DecryptText";

const skills = [
  "C++",
  "JAVASCRIPT",
  "TYPESCRIPT",
  "DSA",
  "REACT.JS",
  "NODE.JS",
  "EXPRESS.JS",
  "REST APIs",
  "MONGODB",
  "TAILWIND",
  "GIT",
  "LINUX",
];

const Skills = () => {
  return (
    <section className="border-t border-black dark:border-white">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 border-b border-black dark:border-white">
        <div className="col-span-full p-4 border-b border-black dark:border-white">
          <h2 className="text-xs font-mono tracking-tighter">
            SYSTEM_CAPABILITIES //
          </h2>
        </div>
        {skills.map((skill, index) => (
          <SkillBlock key={index} skill={skill} />
        ))}
      </div>
    </section>
  );
};

const SkillBlock = ({ skill }) => {
  const [active, setActive] = useState(false);

  return (
    <div
      className="aspect-square border-r border-b border-black dark:border-white flex items-center justify-center p-4 cursor-crosshair hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-0"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <span className="font-mono text-sm md:text-lg tracking-widest break-all">
        <DecryptText text={skill} active={active} />
      </span>
    </div>
  );
};

export default Skills;
