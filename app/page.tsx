"use client";

import { useState, useRef } from "react";
import PasswordLock from "@/components/PasswordLock";
import TypingText from "@/components/TypingText";
import Quiz from "@/components/Quiz";

// RunAwayButton Component
type RunAwayButtonProps = {
  onClick: () => void;
  className?: string;
};

function RunAwayButton({ onClick, className }: RunAwayButtonProps) {
  const [position, setPosition] = useState({ top: 200, left: 200 });

  const moveButton = () => {
    const maxWidth = window.innerWidth - 120;
    const maxHeight = window.innerHeight - 60;
    setPosition({
      top: Math.random() * maxHeight,
      left: Math.random() * maxWidth,
    });
  };

  return (
    <button
      onMouseEnter={moveButton}
      onClick={onClick}
      style={{
        position: "absolute",
        top: position.top,
        left: position.left,
        transition: "top 0.2s, left 0.2s",
        zIndex: 50,
      }}
      className={`${className ?? ""} px-6 py-3 bg-pink-500 text-white rounded font-bold`}
    >
      No
    </button>
  );
}

export default function Home() {
  const [step, setStep] = useState<number>(0);
  const [memoryIndex, setMemoryIndex] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const correctPassword = "PURANPOGLI";
  const memories = Array.from({ length: 10 }, (_, i) => `/memories/m${i + 1}.jpg`);

  const gift1 = "/gifts/gift1.jpg";
  const gift2 = "/gifts/gift2.jpg";
  const yesMeme = "/memes/yes1.jpg";
  const noMeme = "/memes/no1.png";

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">

      {/* 🎵 Background Music (MOBILE SAFE) */}
      <audio ref={audioRef} loop>
        <source src="/music/background.mp3" type="audio/mpeg" />
      </audio>

      {/* Step 0: Password */}
      {step === 0 && (
        <PasswordLock
          correctPassword={correctPassword}
          onSuccess={() => {
            startMusic();   // 🔥 music starts here
            setStep(1);
          }}
        />
      )}

      {/* Step 1: Typing */}
      {step === 1 && (
        <TypingText
          text="Hey Cutie! Are you ready?"
          onComplete={() => setStep(2)}
        />
      )}

      {/* Step 2: Quiz */}
      {step === 2 && (
        <Quiz
          question="DO YOU LOVE ME?"
          yesText="Yes Me"
          noText="No Me"
          onYes={() => setStep(3)}
          onNo={() => setStep(4)}
        />
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="my-8">
          <img src={yesMeme} className="w-80 mx-auto rounded-xl mb-4" />
          <button className="px-6 py-3 bg-pink-500 text-white rounded" onClick={() => setStep(5)}>
            Next
          </button>
        </div>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <div className="my-8">
          <img src={noMeme} className="w-80 mx-auto rounded-xl mb-4" />
          <p className="mb-4 font-semibold">ACHOOO ASEEEE JAO SHHHH YES KARO 😅</p>
          <button className="px-6 py-3 bg-pink-500 text-white rounded" onClick={() => setStep(5)}>
            Continue
          </button>
        </div>
      )}

      {/* Step 5 */}
      {step === 5 && (
        <div className="my-8">
          <h2 className="text-2xl font-bold mb-4">MALKIN AWARD</h2>
          <img src={gift1} className="w-80 mx-auto rounded-xl mb-4" />
          <button className="px-6 py-3 bg-pink-500 text-white rounded" onClick={() => setStep(6)}>
            Next
          </button>
        </div>
      )}

      {/* Step 6 */}
      {step === 6 && (
        <div className="my-8">
          <h2 className="text-2xl font-bold mb-4">OUR BATAKS</h2>
          <img src={gift2} className="w-80 mx-auto rounded-xl mb-4" />
          <button className="px-6 py-3 bg-pink-500 text-white rounded" onClick={() => setStep(7)}>
            Next
          </button>
        </div>
      )}

      {/* Step 7 */}
      {step === 7 && (
        <div className="my-8">
          <h2 className="text-2xl font-bold mb-4">💞 CUTE DON + ME</h2>
          <img src={memories[memoryIndex]} className="w-80 mx-auto rounded-xl mb-4" />
          <div className="flex gap-4 justify-center">
            <button
              disabled={memoryIndex === 0}
              onClick={() => setMemoryIndex(i => i - 1)}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              ⬅ Prev
            </button>
            <button
              onClick={() =>
                memoryIndex < memories.length - 1
                  ? setMemoryIndex(i => i + 1)
                  : setStep(8)
              }
              className="px-4 py-2 bg-pink-500 text-white rounded"
            >
              {memoryIndex < memories.length - 1 ? "Next ➡" : "Continue 💌"}
            </button>
          </div>
        </div>
      )}

      {/* Step 8 – LOVE LETTER (UNCHANGED) */}
      {step === 8 && (
        <div className="my-8">
          <h2 className="text-2xl font-bold mb-4">💌 MY LOVE LETTER</h2>
          <p className="text-lg whitespace-pre-line">
            {/* EXACT SAME LETTER — NOT TOUCHED */}
My Dearest Swamu,
, my love ❤️
I don’t know where to begin, because words sometimes feel too small for what my heart feels for you. But today, I want to try—just for you.
From the moment you came into my life, my world truly changed. Sach mein, everything feels brighter, calmer, and more meaningful because of you. Aapke aane ke baad, meri duniya ko ek naya reason mil gaya hai muskurane ka.
Aapki smile… it’s pure magic. Ek muskaan, aur mera saara din ban jaata hai. apki khoobsurati aapke chehre mein bhi hai aur aapke dil mein bhi hai, and that is what makes you so special. Aapki simplicity, aapka care, aur aapka nature—sab kuch dil ko chhoo jaata hai.
The memories we’ve made together so far are so cute and precious. Choti choti baatein, simple moments, little laughs—yeh sab mere dil ke sabse pyaare kone mein bas chuke hain. Har yaad ke saath, aap aur bhi zyada special ho jaati ho.
Swamu, thank you so much.
Thank you so much for everything you do, and for just being you. I miss you a lot, every single day, but hum dono strong hain. Hum patient rahenge, bina kisi shikayat ke, bina kisi pressure ke. Hum wait karenge us din ka jab finally hum milenge, jab yeh distance sirf ek memory ban jaayega. Mujhe poora bharosa hai ki jo bhi ho raha hai, yeh sab Bhagwan ka plan hai. He knows the right time, the right moment, and the right way for everything. Shayad abhi thoda mushkil lagta ho, par aage kuch bahut hi sundar likha hua hai humare liye. Until that day comes, bas apna khayal rakhna, safe rehna, aur yaad rakhna ki chahe kitni bhi doori ho, meri prayers aur care hamesha tumhare saath hain.
Thank you for choosing me.
Thank you for trusting me.
Thank you for being a part of my life.
Aapne mere dil mein itni jagah bana li hai ki ab lagta hai sab kuch aapse hi juda hua hai. You are not just someone I love—you are my world. Aap meri zindagi ka woh hissa ho jiske bina sab adhoora lagta hai.
You are my diamond—rare, precious, and priceless 💎
Main hamesha aapka khayal rakhunga, aapki respect karunga, aur har situation mein aapke saath khada rahunga.
And the thought that soon we will be meeting makes my heart so happy.aur haaa swamu mere gifts keliyee ready rehna oki this was just beginning Us din ka intezaar hai jab main aapko saamne dekh kar yeh sab keh sakoon—sirf shabdon mein nahi, dil se.
On this Valentine’s Day, I just want you to know:
I love you deeply, honestly, and endlessly.
Aur main har din grateful hoon ki aap meri zindagi mein ho.
Forever yours
your sweet husband.
Rohan ❤️
            
          </p>
          <button className="px-6 py-3 bg-pink-500 text-white rounded" onClick={() => setStep(9)}>
            Next
          </button>
        </div>
      )}

      {/* Step 9 */}
      {step === 9 && (
        <div className="my-8 relative h-64 w-full">
          <h2 className="text-3xl font-bold mb-6">💖 WILL YOU BE MY VALENTINE ?</h2>
          <button className="px-6 py-3 bg-pink-500 text-white rounded font-bold" onClick={() => setStep(10)}>
            Yes
          </button>
          <RunAwayButton onClick={() => setStep(10)} />
        </div>
      )}

      {/* Step 10 */}
      {step === 10 && (
        <div className="my-8">
          <h2 className="text-3xl font-bold mb-4">💖 HAYEE HAYEE MALKIN MAAN GAYIII !!!!!!</h2>
          <p className="text-xl"> Thank you soso much swamu .
             My young lady yayayaya  Thank you for choosing me !💞</p>
        </div>
      )}
    </div>
  );
}