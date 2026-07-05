import React, { useEffect, useState } from "react";
import { Heart, Sparkles as SparkleIcon, ArrowRight, RefreshCw, ChevronLeft } from "lucide-react";
import Sparkles from "./Sparkles";

interface EndingScreenProps {
  onRestart: () => void;
  onBackToLetter: () => void;
}

interface EndingBalloon {
  id: number;
  x: number; // percentage left (10 to 90)
  size: number; // scale
  speed: number; // animation duration
  delay: number; // animation delay
  color: string; // Tailwind colors
  type: "standard" | "heart";
}

interface EndingHeart {
  id: number;
  x: number; // percentage left
  size: number; // in pixels
  speed: number; // speed duration
  delay: number;
  rotation: number;
}

export default function EndingScreen({ onRestart, onBackToLetter }: EndingScreenProps) {
  const [balloons, setBalloons] = useState<EndingBalloon[]>([]);
  const [hearts, setHearts] = useState<EndingHeart[]>([]);

  // Initialize dreamy floating elements
  useEffect(() => {
    const balloonColors = [
      "from-purple-300 to-purple-400",
      "from-pink-300 to-pink-400",
      "from-indigo-300 to-indigo-400",
      "from-rose-300 to-rose-400",
      "from-fuchsia-300 to-fuchsia-400",
    ];

    const generatedBalloons: EndingBalloon[] = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 85 + 5, // 5% to 90%
      size: Math.random() * 0.35 + 0.65, // 0.65 to 1.0
      speed: Math.random() * 12 + 15, // 15s to 27s
      delay: Math.random() * -15, // start staggered/already floating
      color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
      type: Math.random() > 0.55 ? "heart" : "standard",
    }));

    const generatedHearts: EndingHeart[] = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      size: Math.random() * 12 + 10, // 10px to 22px
      speed: Math.random() * 6 + 6, // 6s to 12s
      delay: Math.random() * -8,
      rotation: Math.random() * 40 - 20, // -20deg to 20deg
    }));

    setBalloons(generatedBalloons);
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="relative flex-1 flex flex-col justify-between px-6 py-10 z-20 overflow-hidden bg-gradient-to-b from-[#EAD8FF] via-[#DCC8FF] to-[#CBA7FF] select-none">
      
      {/* Sparkles background layer */}
      <Sparkles intensity="magical" />

      {/* Soft Ambient Glows (lavender / pink) around the screen edges */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-purple-400/10 blur-3xl -z-10 animate-pulse" style={{ animationDuration: "6s" }} />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 rounded-full bg-pink-400/15 blur-3xl -z-10 animate-pulse" style={{ animationDuration: "8s" }} />
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[1px] pointer-events-none -z-10" />

      {/* Gently Drifting Balloons Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {balloons.map((b) => (
          <div
            key={`b-${b.id}`}
            className="absolute bottom-[-150px] flex flex-col items-center opacity-65"
            style={{
              left: `${b.x}%`,
              animation: `float-up-ending ${b.speed}s linear infinite`,
              animationDelay: `${b.delay}s`,
              transform: `scale(${b.size})`,
            }}
          >
            {b.type === "heart" ? (
              <div className="relative w-10 h-9">
                <div className={`absolute inset-0 bg-gradient-to-br ${b.color} rounded-full`} style={{ transform: "translateX(-25%)", width: "100%", height: "100%" }} />
                <div className={`absolute inset-0 bg-gradient-to-bl ${b.color} rounded-full`} style={{ transform: "translateX(25%)", width: "100%", height: "100%" }} />
                <div className="absolute top-1 left-1.5 w-1.5 h-1.5 bg-white/25 rounded-full" />
              </div>
            ) : (
              <div className={`w-9 h-12 bg-gradient-to-b ${b.color} rounded-[50%_50%_50%_50%_/_40%_40%_60%_60%] relative shadow-xs`}>
                <div className="absolute top-1.5 left-2 w-2 h-3 bg-white/35 rounded-full rotate-[25deg]" />
              </div>
            )}
            <div className="w-0.5 h-10 bg-purple-300/40" />
          </div>
        ))}
      </div>

      {/* Slow Floating Hearts Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {hearts.map((h) => (
          <Heart
            key={`h-${h.id}`}
            className="absolute bottom-[-50px] text-pink-400/45 fill-pink-300/35 animate-heart-float-ending"
            style={{
              left: `${h.x}%`,
              width: `${h.size}px`,
              height: `${h.size}px`,
              animationDuration: `${h.speed}s`,
              animationDelay: `${h.delay}s`,
              transform: `rotate(${h.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Main Glassmorphic Card Container - Perfectly aligned in center */}
      <div className="my-auto z-20 flex flex-col items-center justify-center w-full">
        
        {/* Soft Lavender and White outer glow circle */}
        <div className="relative w-full max-w-sm flex items-center justify-center p-1">
          
          {/* Lavender/White Ambient Aura behind the card */}
          <div className="absolute -inset-4 bg-gradient-to-r from-white/35 via-[#C7B4FF]/40 to-white/35 rounded-[38px] opacity-75 blur-2xl animate-pulse" style={{ animationDuration: "4s" }} />
          
          {/* Beautiful Frosted Glass Card with subtle natural floating animation */}
          <div className="relative w-full max-w-[325px] px-6 py-8 rounded-[32px] glass-premium text-center border border-white/55 shadow-[0_15px_40px_rgba(139,92,246,0.15)] flex flex-col items-center justify-center select-none animate-ending-fade-in animate-ending-float z-20">
            
            {/* Elegant glass reflect effect across the top left corner */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-[32px]" />

            {/* Small Glowing Purple Heart at the top */}
            <div className="text-purple-500 text-3xl mb-4 drop-shadow-[0_0_10px_rgba(167,139,250,0.5)] animate-pulse" style={{ animationDuration: "2s" }}>
              💜
            </div>

            {/* Message Content with beautiful font pairings */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-purple-950 tracking-tight leading-snug glow-text">
                Happy Birthday, Anu.
              </h2>
              
              <div className="space-y-3 font-sans text-sm sm:text-base text-purple-900/90 font-semibold tracking-wide leading-relaxed">
                <p className="animate-pulse" style={{ animationDuration: "5s" }}>
                  Thank you for existing.
                </p>
                <p>
                  I hope today reminds you<br />
                  how loved you are.
                </p>
              </div>

              {/* Signature/Handwritten Ending block */}
              <div className="pt-3 flex flex-col items-center justify-center">
                <span className="text-[11px] font-bold text-purple-800/40 uppercase tracking-widest">Always yours,</span>
                <span className="font-handwritten text-4xl text-purple-950 font-extrabold rotate-[-2deg] mt-1 select-text selection:bg-purple-200">
                  Love, Aghi
                </span>
              </div>
            </div>

            {/* Floating tiny twinkling sparkles inside card */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[32px]">
              <span className="absolute top-4 left-6 text-white text-[10px] opacity-60 animate-ping">✦</span>
              <span className="absolute bottom-6 right-6 text-purple-200 text-xs opacity-75 animate-ping" style={{ animationDelay: "1s" }}>✦</span>
            </div>

          </div>
        </div>
      </div>

      {/* Action Navigation Buttons Block */}
      <div className="w-full flex flex-col items-center justify-center space-y-4 z-30 select-none shrink-0 mt-4">
        
        {/* Main "Relive Our Story" rounded glassmorphism button */}
        <button
          onClick={onRestart}
          className="w-full max-w-[270px] py-3.5 px-6 rounded-full bg-white/35 backdrop-blur-md border border-white/60 text-purple-950 font-bold tracking-wider text-sm hover:bg-white/55 hover:scale-102 active:scale-97 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_8px_32px_rgba(139,92,246,0.12)] cursor-pointer hover:border-purple-300"
        >
          <span className="text-sm shrink-0">💜</span>
          <span className="font-bold">Relive Our Story</span>
        </button>

        {/* Back to Letter Button */}
        <button
          onClick={onBackToLetter}
          className="w-full max-w-[200px] py-2 px-4 rounded-xl bg-purple-950/10 hover:bg-purple-950/15 text-purple-950/70 hover:text-purple-950 text-[11px] font-bold tracking-wider hover:scale-101 active:scale-98 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer border border-purple-950/5 hover:border-purple-950/10"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Back to Letter</span>
        </button>

      </div>

      {/* Embedded CSS for premium ending animations */}
      <style>{`
        @keyframes ending-float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-5px) rotate(0.5deg);
          }
        }
        
        .animate-ending-float {
          animation: ending-float 5s ease-in-out infinite;
        }

        @keyframes ending-fade-in {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        .animate-ending-fade-in {
          animation: ending-fade-in 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes float-up-ending {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          5% {
            opacity: 0.7;
          }
          95% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-950px) rotate(15deg);
            opacity: 0;
          }
        }

        @keyframes heart-float-ending {
          0% {
            transform: translateY(0) scale(0.7) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.55;
          }
          90% {
            opacity: 0.55;
          }
          100% {
            transform: translateY(-800px) scale(1.1) rotate(25deg);
            opacity: 0;
          }
        }

        .animate-heart-float-ending {
          animation: heart-float-ending 10s linear infinite;
        }
      `}</style>

    </div>
  );
}
