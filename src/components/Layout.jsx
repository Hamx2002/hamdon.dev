import React from "react";
import ThemeToggle from "./ThemeToggle";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-500">
      <ThemeToggle />
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {children}
      </main>
    </div>
  );
};

export default Layout;
