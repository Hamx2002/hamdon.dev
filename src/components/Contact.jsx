import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="py-20 border-t border-black dark:border-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div>
          <h2 className="text-sm font-bold tracking-widest mb-4">
            GOT A PROJECT?
          </h2>
          <motion.a
            href="mailto:hamdanahamed426@gmail.com"
            className="text-[10vw] leading-none font-black uppercase hover:text-gray-500 dark:hover:text-gray-400 transition-colors block"
            whileHover={{ x: 20 }}
          >
            LET'S TALK
          </motion.a>
        </div>

        <div className="flex flex-col gap-2 text-right">
          <a
            href="https://linkedin.com/in/hamx2002"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-lg hover:underline"
          >
            LINKEDIN ↗
          </a>
          <a
            href="https://github.com/Hamx2002"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-lg hover:underline"
          >
            GITHUB ↗
          </a>
          <p className="mt-8 text-gray-500 text-sm">© 2026 Hamdan Ahmad</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
