"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [hoverCount, setHoverCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  const reactions = [
    "you sure?",
    "be so serious right now 😭",
    "okay now you’re stressing me out",
    "the country music playlist depended on this 🤠",
    "flowers are mentally purchased already 🌹",
    "the bear is literally begging now",
    "this is becoming emotionally damaging 😭",
    "NO WAY you’re still trying to press this",
  ];

  const moveButton = () => {
    setHoverCount((prev) => prev + 1);
  };

  if (accepted) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-100 to-orange-100 px-6 overflow-hidden relative">

        {/* Floating sparkles */}
        <div className="absolute top-20 left-20 text-3xl animate-pulse">
          ✨
        </div>

        <div className="absolute top-40 right-32 text-2xl animate-pulse">
          🤍
        </div>

        <div className="absolute bottom-20 left-1/3 text-3xl animate-pulse">
          🌹
        </div>

        <div className="absolute bottom-32 right-1/4 text-2xl animate-pulse">
          💫
        </div>
{/* Floating Confetti */}
<div className="absolute inset-0 overflow-hidden pointer-events-none">

  <div className="absolute top-10 left-10 text-3xl animate-bounce">
    ✨
  </div>

  <div className="absolute top-20 right-20 text-2xl animate-pulse">
    🌸
  </div>

  <div className="absolute bottom-20 left-1/4 text-3xl animate-bounce">
    ✨
  </div>

  <div className="absolute bottom-32 right-1/3 text-2xl animate-pulse">
    💫
  </div>

  <div className="absolute top-1/2 left-1/2 text-4xl animate-ping">
    🤍
  </div>

</div>
        {/* YES CARD */}
        <div className="bg-white/70 backdrop-blur-xl rounded-[40px] shadow-2xl p-8 md:p-10 max-w-2xl text-center border border-white/50 relative z-10 animate-[fadeIn_0.8s_ease]">

          {/* Happy Bear */}
          <div className="flex justify-center mb-6">
            <img
  src="/images/happybear.gif"
  alt="happy bear"
  className="w-[190px] md:w-[210px] drop-shadow-xl mx-auto"
/>
          </div>

          {/* Main Title */}
          <h1 className="text-2xl md:text-4xl font-bold text-rose-400 mb-6 leading-tight">
            Alright then…
            <br />
            let’s make this one
            <br />
            worth saying yes to 🤍
            
          </h1>

          {/* Main Text */}
          <p className="text-lg md:text-xl text-zinc-500 leading-relaxed">
            trust me…
            <br />
this’ll be worth the wait 🤍 
          </p>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-amber-50 via-rose-100 to-pink-100 px-6 relative">

      {/* Hanging Lights */}
      <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none overflow-hidden">
        <div className="w-full max-w-6xl flex justify-around px-6">

          <div className="flex flex-col items-center">
            <div className="w-[2px] h-28 bg-yellow-200/70"></div>
            <div className="w-5 h-5 rounded-full bg-yellow-300 blur-[2px] shadow-[0_0_25px_rgba(253,224,71,0.9)] animate-pulse"></div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[2px] h-20 bg-yellow-200/70"></div>
            <div className="w-5 h-5 rounded-full bg-yellow-300 blur-[2px] shadow-[0_0_25px_rgba(253,224,71,0.9)] animate-pulse"></div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[2px] h-32 bg-yellow-200/70"></div>
            <div className="w-5 h-5 rounded-full bg-yellow-300 blur-[2px] shadow-[0_0_25px_rgba(253,224,71,0.9)] animate-pulse"></div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[2px] h-24 bg-yellow-200/70"></div>
            <div className="w-5 h-5 rounded-full bg-yellow-300 blur-[2px] shadow-[0_0_25px_rgba(253,224,71,0.9)] animate-pulse"></div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[2px] h-28 bg-yellow-200/70"></div>
            <div className="w-5 h-5 rounded-full bg-yellow-300 blur-[2px] shadow-[0_0_25px_rgba(253,224,71,0.9)] animate-pulse"></div>
          </div>

        </div>
      </div>

      {/* Background Sparkles */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-20 left-20 text-3xl animate-pulse">
          ✨
        </div>

        <div className="absolute top-40 right-32 text-2xl animate-pulse">
          🤍
        </div>

        <div className="absolute bottom-32 left-1/4 text-2xl animate-pulse">
          🌹
        </div>

        <div className="absolute bottom-20 right-1/3 text-3xl animate-pulse">
          ✨
        </div>

      </div>

      {/* Burst Sparkles */}
      {showSparkles && (
        <>
          <div className="absolute top-1/4 left-1/4 text-6xl animate-ping">
            ✨
          </div>

          <div className="absolute top-1/3 right-1/4 text-5xl animate-ping">
            🌟
          </div>

          <div className="absolute bottom-1/3 left-1/3 text-6xl animate-ping">
            ✨
          </div>

          <div className="absolute bottom-1/4 right-1/3 text-5xl animate-ping">
            💫
          </div>

          <div className="absolute top-1/2 left-1/2 text-7xl animate-ping">
            ✨
          </div>
        </>
      )}

      {/* Main Card */}
      <div className="relative z-10 bg-white/60 backdrop-blur-2xl rounded-[40px] shadow-2xl p-10 md:p-14 max-w-3xl text-center border border-white/40">

        {/* Greeting */}
        <p className="text-zinc-500 text-lg mb-6 italic">
          hey you 🤍
        </p>

        {/* Main Title */}
        <h1 className="text-2xl md:text-4xl font-bold text-zinc-800 leading-tight mb-8">
          A whole month later
          <br />
          and somehow you’re still my favorite thought.
        </h1>

        {/* Paragraph */}
        <p className="text-zinc-600 text-lg md:text-2xl leading-relaxed mb-6">
          I guess some people just leave a stronger impression than others.
        </p>

        {/* Small Line */}
        <p className="text-zinc-500 text-base md:text-lg mb-10 italic">
          So… I figured I should probably do something about that
        </p>

        {/* Question Box */}
        <div className="bg-white/50 rounded-3xl p-8 border border-white/40 mb-10">
          <p className="text-2xl md:text-4xl font-semibold text-zinc-800 leading-relaxed">
            Would you let me take you out properly this time?
          </p>
        </div>

        {/* Reactions */}
        <p className="text-zinc-500 text-lg mb-6 h-6 transition-all duration-300">
          {hoverCount > 0 &&
            reactions[Math.min(hoverCount - 1, reactions.length - 1)]}
        </p>

        {/* Pliss Bear Appears Later */}
        {hoverCount >= 2 && (
          <div className="flex justify-center mb-6">
            <Image
              src="/images/pliss.jpg"
              alt="pliss bear"
              width={170}
              height={170}
              className="drop-shadow-xl rounded-3xl"
            />
          </div>
        )}

        {/* Buttons */}
        <div className="relative h-40 flex items-center justify-center">

          {/* YES BUTTON */}
          <button
            onClick={() => {
              setShowSparkles(true);

              setTimeout(() => {
                setAccepted(true);
              }, 800);
            }}
            style={{
              transform: `scale(${1 + hoverCount * 0.12})`,
            }}
            className="px-10 py-4 rounded-2xl bg-rose-500 text-white font-bold text-xl shadow-xl transition-all duration-300 hover:scale-110"
          >
            Yes 🌹
          </button>

          {/* NO BUTTON */}
          <button
            onMouseEnter={moveButton}
            style={
              hoverCount === 0
                ? {}
                : {
                    position: "absolute",
                    top: `${5 + (hoverCount * 17) % 85}%`,
                    left: `${5 + (hoverCount * 23) % 85}%`,
                  }
            }
            className={`px-10 py-4 rounded-2xl bg-zinc-200 text-zinc-700 font-bold text-xl shadow-xl transition-all duration-300 ${
              hoverCount === 0 ? "ml-4" : "absolute"
            }`}
          >
            {"No" + "o".repeat(hoverCount)}
          </button>

        </div>

        {/* Footer */}
        <p className="mt-10 text-zinc-500 italic">
          — from the guy whose music taste you accidentally changed
        </p>

      </div>
    </main>
  );
}