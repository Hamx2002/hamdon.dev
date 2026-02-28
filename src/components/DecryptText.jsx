import React, { useState, useEffect } from "react";

const DecryptText = ({ text, active, speed = 30, className = "" }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    let interval;
    // If active (hovered) OR if we just want it to run once (could add autoRun prop later)
    // For now, only run if active is true.
    if (active) {
      let iteration = 0;
      interval = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join(""),
        );

        if (iteration >= text.length) clearInterval(interval);
        iteration += 1 / 3;
      }, speed);
    } else {
      setDisplayText(text);
    }
    return () => clearInterval(interval);
  }, [active, text, speed]);

  return <span className={className}>{displayText}</span>;
};

export default DecryptText;
