"use client";

import { FC } from "react";

interface QuizProps {
  question: string;
  yesMeme: string;
  noMeme: string;
  onYes: () => void;
  onNo: () => void;
}

const Quiz: FC<QuizProps> = ({ question, yesMeme, noMeme, onYes, onNo }) => {
  return (
    <div className="slide">
      <h2>{question}</h2>
      <button onClick={onYes}>YES</button>
      <button onClick={onNo}>NO</button>
    </div>
  );
};

export default Quiz;