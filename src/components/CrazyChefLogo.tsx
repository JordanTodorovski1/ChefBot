'use client';

import React from 'react';

interface CrazyChefLogoProps {
  className?: string;
  subtitle?: string;
}

export const CrazyChefLogo: React.FC<CrazyChefLogoProps> = ({
  className = 'h-9 sm:h-10',
  subtitle = 'Personal Chef',
}) => {
  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      {/* Crazy Animated Chef Icon */}
      <div className="relative group shrink-0">
        {/* Neon Glow backdrop */}
        <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 rounded-xl sm:rounded-2xl blur-xs opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse" />

        {/* Logo Container */}
        <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-orange-500/40 p-1 flex items-center justify-center shadow-lg shadow-orange-500/30 overflow-hidden">
          {/* Background fire effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-orange-600/40 via-transparent to-transparent" />

          {/* Crazy Chef SVG */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full transform group-hover:scale-110 transition-transform duration-200"
          >
            {/* Crossed Cleaver / Spatula in background */}
            <path
              d="M18 22L82 82M82 22L18 82"
              stroke="#f97316"
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.4"
            />

            {/* Glowing Flame on top of the hat */}
            <path
              d="M50 8C50 8 58 16 55 22C60 18 64 22 62 28C60 32 55 35 50 35C45 35 40 32 38 28C36 22 40 18 45 22C42 16 50 8 50 8Z"
              fill="url(#flame-gradient)"
              className="animate-bounce"
            />

            {/* Big Chef Hat (Toque) */}
            <path
              d="M25 46C20 42 22 30 32 30C34 22 45 20 50 24C55 20 66 22 68 30C78 30 80 42 75 46C72 49 68 50 68 55L32 55C32 50 28 49 25 46Z"
              fill="#FFFFFF"
              stroke="#fb923c"
              strokeWidth="2.5"
            />
            {/* Hat band */}
            <path
              d="M31 54H69V58C69 60 67 62 65 62H35C33 62 31 60 31 58V54Z"
              fill="#ea580c"
            />

            {/* Chef Face */}
            <rect
              x="33"
              y="60"
              width="34"
              height="26"
              rx="12"
              fill="#FED7AA"
            />

            {/* Crazy Thug-Life / Cool Neon Sunglasses */}
            <polygon
              points="30,65 48,65 45,74 34,74"
              fill="#09090b"
              stroke="#f59e0b"
              strokeWidth="1.5"
            />
            <polygon
              points="52,65 70,65 66,74 55,74"
              fill="#09090b"
              stroke="#f59e0b"
              strokeWidth="1.5"
            />
            {/* Glasses bridge */}
            <line x1="48" y1="68" x2="52" y2="68" stroke="#f59e0b" strokeWidth="2" />
            {/* Sunglasses neon reflection */}
            <line x1="33" y1="67" x2="42" y2="72" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="55" y1="67" x2="64" y2="72" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />

            {/* Big Mustache */}
            <path
              d="M40 78C44 76 48 77 50 80C52 77 56 76 60 78C62 79 63 82 60 82C55 82 52 80 50 81C48 80 45 82 40 82C37 82 38 79 40 78Z"
              fill="#7c2d12"
            />

            {/* Tongue / Smirk */}
            <path
              d="M47 83C47 85 53 85 53 83"
              stroke="#ef4444"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Gradients */}
            <defs>
              <linearGradient id="flame-gradient" x1="50" y1="8" x2="50" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#facc15" />
                <stop offset="0.5" stopColor="#f97316" />
                <stop offset="1" stopColor="#dc2626" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Name */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1 sm:gap-1.5 leading-none">
          <span className="font-black text-base sm:text-lg tracking-tighter bg-gradient-to-r from-orange-500 via-amber-500 to-red-500 bg-clip-text text-transparent">
            CHEF<span className="text-zinc-900 dark:text-zinc-100">BOT</span>
          </span>
          <span className="inline-block text-[9px] sm:text-[10px] font-extrabold uppercase px-1 sm:px-1.5 py-0.5 rounded bg-orange-500 text-white tracking-widest shadow-xs">
            AI
          </span>
        </div>
        <span className="text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-zinc-400 dark:text-zinc-500 -mt-0.5">
          {subtitle}
        </span>
      </div>
    </div>
  );
};
