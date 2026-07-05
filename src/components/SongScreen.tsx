import React, { useState, useEffect, useRef, MouseEvent } from "react";
import { Sparkles as SparklesIcon, Heart, Star, Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, ArrowRight } from "lucide-react";
import Sparkles from "./Sparkles";
// @ts-ignore
import songCoverImage from "../assets/song-cover-image.png";

interface SongScreenProps {
  onContinue: () => void;
}

export default function SongScreen({ onContinue }: SongScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(12); // start at 12 seconds
  const [isShuffled, setIsShuffled] = useState(false);
  const [isRepeated, setIsRepeated] = useState(true);
  const [showSpotifyNotification, setShowSpotifyNotification] = useState(false);
  const progressIntervalRef = useRef<number | null>(null);

  const duration = 288; // 4:48 in seconds for Maula Mere Maula

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  // Handle playing simulation
  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= duration) {
            if (isRepeated) {
              return 0; // restart
            } else {
              setIsPlaying(false);
              return duration;
            }
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, isRepeated]);

  const togglePlay = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    
    if (nextPlaying) {
      setShowSpotifyNotification(true);
      setTimeout(() => {
        setShowSpotifyNotification(false);
      }, 4000);
    }
    
    // Deep-link to Spotify or Web Player
    window.open("https://open.spotify.com/track/4CGBTtlrjZj7ydpV52cgB4?si=ccbd06c29add4d32", "_blank");
  };

  const handleProgressBarClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const clickRatio = Math.max(0, Math.min(1, clickX / width));
    setProgress(Math.floor(clickRatio * duration));
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between px-6 py-8 z-20 overflow-hidden bg-gradient-to-b from-[#EAD8FF] via-[#DCC8FF] to-[#CBA7FF] select-none">
      
      {/* Floating Sparkles background */}
      <Sparkles intensity="magical" />

      {/* Spotify Connection Toast Notification */}
      {showSpotifyNotification && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-xs bg-black/85 backdrop-blur-md text-white py-3 px-4 rounded-2xl shadow-xl border border-white/10 text-xs flex items-center gap-2.5 animate-bounce-horizontal justify-center">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
          <p className="font-semibold text-[11px] leading-tight text-center">
            Playing "Maula Mere Maula" on Spotify 🎵
          </p>
        </div>
      )}

      {/* Header section */}
      <div className="text-center space-y-2 select-none z-30 mt-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-purple-950 tracking-tight leading-snug pt-2 px-4 drop-shadow-[0_2px_10px_rgba(156,123,255,0.3)]">
          One Song That Reminds Me of You 💜
        </h1>
      </div>

      {/* Spotify style album visual container */}
      <div className="my-auto z-20 flex flex-col items-center justify-center space-y-6">
        
        {/* Album Art with Glassmorphic frame and premium animations */}
        <div className="relative select-none animate-album-fade-in animate-album-float">
          {/* Soft white and lavender glow around the cover frame */}
          <div className="absolute -inset-4 bg-gradient-to-r from-white/40 via-[#9C7BFF]/35 to-white/40 rounded-[44px] opacity-80 blur-xl animate-pulse" style={{ animationDuration: "3s" }} />
          <div className="absolute -inset-1.5 bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] rounded-[36px] opacity-40 blur-xl" />
          
          {/* Subtle floating sparkles & tiny animated hearts appearing occasionally around the album cover */}
          <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
            <span className="absolute top-4 left-4 text-white text-base animate-pulse">✦</span>
            <span className="absolute bottom-4 right-4 text-purple-200 text-lg animate-pulse" style={{ animationDelay: "1.5s" }}>✦</span>
            <span className="absolute top-1/2 -right-4 text-pink-400 text-xs animate-heart-float opacity-75">❤️</span>
            <span className="absolute bottom-1/3 -left-4 text-purple-400 text-sm animate-heart-float opacity-60" style={{ animationDelay: "2s" }}>💜</span>
          </div>

          <div className="relative w-64 h-64 bg-white/75 backdrop-blur-md p-4 rounded-[32px] border border-white/80 shadow-[0_20px_50px_rgba(139,92,246,0.18)] flex flex-col justify-between">
            
            {/* Premium Album Photo Artwork Frame */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gradient-to-tr from-[#DCC8FF] via-[#9C7BFF] to-[#CBA7FF] flex items-center justify-center border border-purple-200/60 shadow-[0_4px_15px_rgba(156,123,255,0.3)]">
              
              {/* Permanent embedded photo of us (using romantic couple placeholder image) */}
              <img
                src={songCoverImage}
                alt="Us Together"
                className="w-full h-full object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />

              {/* Subtle glass reflection across the top edge */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 pointer-events-none rounded-2xl" />
              <div className="absolute top-0 left-0 right-0 h-[45%] bg-gradient-to-b from-white/25 to-transparent -skew-y-12 origin-top-left pointer-events-none" />

              {/* Glowing Ambient sparkles */}
              <div className="absolute top-3 left-3 text-white/80 text-xs drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">✦</div>
              <div className="absolute bottom-3 right-3 text-white/80 text-xs drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">✦</div>
            </div>

            {/* Song title and artist credits inside polaroid sleeve */}
            <div className="text-center pt-2">
              <p className="font-serif italic font-extrabold text-purple-950 text-sm leading-tight">
                Maula Mere Maula Mere
              </p>
              <p className="text-[10px] font-bold text-purple-600 tracking-wider uppercase mt-1">
                Roop Kumar Rathod
              </p>
            </div>

          </div>
        </div>

        {/* Captions below art */}
        <div className="text-center space-y-1.5 px-4 select-none">
          <p className="text-xs font-semibold text-purple-700/60 italic">
            Close your eyes and listen. 💜
          </p>
        </div>

        {/* Player Controls Container */}
        <div className="w-full max-w-[310px] bg-white/45 backdrop-blur-md border border-white/60 p-5 rounded-3xl shadow-sm space-y-4">
          
          {/* Spotify Connection Status Pill */}
          <div className="flex items-center justify-center gap-1.5 py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-800 font-bold tracking-wider uppercase select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Spotify Connected</span>
          </div>

          {/* Progress Timeline Slider */}
          <div className="space-y-1">
            <div 
              onClick={handleProgressBarClick}
              className="h-2 w-full bg-purple-200/50 rounded-full overflow-hidden cursor-pointer relative"
            >
              <div 
                className="h-full bg-gradient-to-r from-[#4F2D8A] to-[#9C7BFF] rounded-full transition-all duration-300"
                style={{ width: `${(progress / duration) * 100}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border border-purple-400 rounded-full shadow-md transition-all duration-300"
                style={{ left: `calc(${(progress / duration) * 100}% - 7px)` }}
              />
            </div>

            {/* Timers */}
            <div className="flex justify-between items-center text-[10px] font-bold text-purple-950/60 select-none">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Spotify-style Playback controls */}
          <div className="flex justify-between items-center px-2 select-none">
            {/* Shuffle button */}
            <button
              onClick={() => setIsShuffled(!isShuffled)}
              className={`p-1.5 rounded-lg transition ${
                isShuffled ? "text-purple-700 scale-105" : "text-purple-950/60 hover:text-purple-950"
              }`}
            >
              <Shuffle className="w-4 h-4" />
            </button>

            {/* Back button */}
            <button
              onClick={() => setProgress(0)}
              className="p-1.5 rounded-lg text-purple-950/80 hover:text-purple-950 transition active:scale-90"
            >
              <SkipBack className="w-5 h-5 fill-purple-950/20" />
            </button>

            {/* Circular Glowing Play Button */}
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-[#4F2D8A] to-[#9C7BFF] text-white flex items-center justify-center shadow-md hover:brightness-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(156,123,255,0.4)]"
              title="Open and Play in Spotify 🎵"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white fill-white" />
              ) : (
                <Play className="w-6 h-6 text-white fill-white translate-x-[1px]" />
              )}
            </button>

            {/* Forward button */}
            <button
              onClick={() => setProgress(Math.min(duration, progress + 15))}
              className="p-1.5 rounded-lg text-purple-950/80 hover:text-purple-950 transition active:scale-90"
              title="Forward 15s"
            >
              <SkipForward className="w-5 h-5 fill-purple-950/20" />
            </button>

            {/* Repeat button */}
            <button
              onClick={() => setIsRepeated(!isRepeated)}
              className={`p-1.5 rounded-lg transition ${
                isRepeated ? "text-purple-700 scale-105" : "text-purple-950/60 hover:text-purple-950"
              }`}
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Proceed to Unlocked Surprise */}
      <div className="w-full space-y-3 z-20 flex flex-col items-center select-none">
        <button
          onClick={onContinue}
          className="w-full max-w-xs py-2.5 px-6 rounded-xl bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] text-white font-bold text-sm tracking-wider hover:brightness-105 cursor-pointer shadow-[0_0_15px_rgba(156,123,255,0.35)] active:scale-98 transition-all flex items-center justify-center gap-1.5"
        >
          <span>Continue 💜</span>
          <ArrowRight className="w-3.5 h-3.5 text-white animate-bounce-horizontal" />
        </button>

        {/* Floating audio visualization feedback */}
        {isPlaying && (
          <div className="flex justify-center gap-1 items-end h-6 w-full mt-2">
            <span className="w-1 h-3 bg-purple-600 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
            <span className="w-1 h-5 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "0.3s" }} />
            <span className="w-1 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
            <span className="w-1 h-6 bg-indigo-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
            <span className="w-1 h-1 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
            <span className="w-1 h-4 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
            <span className="w-1 h-2.5 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
          </div>
        )}
      </div>

      {/* Embedded CSS for premium album frame animations */}
      <style>{`
        @keyframes album-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        
        .animate-album-float {
          animation: album-float 4s ease-in-out infinite;
        }

        @keyframes album-fade-in {
          from {
            opacity: 0;
            transform: scale(0.97) translateY(4px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        .animate-album-fade-in {
          animation: album-fade-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes heart-float {
          0% {
            transform: translateY(15px) scale(0.8) rotate(0deg);
            opacity: 0;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-25px) scale(1.1) rotate(15deg);
            opacity: 0;
          }
        }

        .animate-heart-float {
          animation: heart-float 3.5s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}
