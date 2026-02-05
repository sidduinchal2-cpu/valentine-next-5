"use client";

import { useState } from "react";

interface RunawayButtonProps {
  text: string;
}

export default function RunawayButton({ text }: RunawayButtonProps) {
  const [position, setPosition] = useState({ top: "50%", left: "50%" });

  const handleMouseEnter = () => {
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;
    const newLeft = Math.random() * maxX;
    const newTop = Math.random() * maxY;
    setPosition({ top: `${newTop}px`, left: `${newLeft}px` });
  };

  return (
    <button
      onMouseEnter={handleMouseEnter}
      style={{
        position: "absolute",
        top: position.top,
        left: position.left,
        padding: "12px 20px",
        borderRadius: "12px",
        cursor: "pointer",
        backgroundColor: "#ff6b81",
        color: "white",
        fontWeight: "bold",
        border: "none",
        transition: "top 0.3s, left 0.3s",
        zIndex: 999,
      }}
    >
      {text}
    </button>
  );
}