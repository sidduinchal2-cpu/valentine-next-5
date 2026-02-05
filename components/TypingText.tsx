"use client";

import { FC, useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  onComplete: () => void;
}

const TypingText: FC<TypingTextProps> = ({ text, onComplete }) => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text[index]);
      index++;
      if (index === text.length) {
        clearInterval(interval);
        onComplete(); // called when typing finishes
      }
    }, 50); // typing speed
    return () => clearInterval(interval);
  }, [text, onComplete]);

  return <h2 style={{ textAlign: "center" }}>{displayed}</h2>;
};

export default TypingText;