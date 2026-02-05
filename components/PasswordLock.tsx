"use client";

import { useState, FC } from "react";

interface PasswordLockProps {
  correctPassword: string;
  onSuccess: () => void;
}

const PasswordLock: FC<PasswordLockProps> = ({ correctPassword, onSuccess }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input === correctPassword) {
      onSuccess(); // Unlocks the next slide
    } else {
      setError(true);
    }
  };

  return (
    <div className="slide">
      <h2>Enter the secret password 💖</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type the secret"
          style={{ padding: "8px", borderRadius: "8px", marginRight: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>Unlock</button>
      </form>
      {error && <p style={{ color: "red" }}>Incorrect password! Try again 😅</p>}
    </div>
  );
};

export default PasswordLock;