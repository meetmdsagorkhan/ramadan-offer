'use client';

import React from 'react';
import LottieReactComponent from './LottieReactComponent';

export default function RamadanBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* CSS Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes glow {
          0%, 100% { opacity: 0.4; filter: blur(40px); }
          50% { opacity: 0.8; filter: blur(60px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes drift {
          0% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(30px) translateY(-15px); }
          50% { transform: translateX(-20px) translateY(10px); }
          75% { transform: translateX(15px) translateY(-5px); }
          100% { transform: translateX(0) translateY(0); }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-glow { animation: glow 4s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
        .animate-drift { animation: drift 20s ease-in-out infinite; }
        .animate-rotate { animation: rotate 30s linear infinite; }
      `}} />

      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 via-amber-50/10 to-emerald-100/20" />
      
      {/* Crescent Moon */}
      <div className="absolute top-16 right-[10%] w-32 h-32 animate-float" style={{animationDelay: '1s'}}>
        <div className="relative w-full h-full">
          <div className="absolute inset-0 rounded-full border-4 border-amber-300/30" />
          <div className="absolute top-2 left-2 w-24 h-24 bg-gradient-to-br from-emerald-50/20 to-amber-50/20 rounded-full" />
        </div>
      </div>
      
      {/* Stars */}
      <div className="absolute top-24 left-[20%] w-3 h-3 bg-amber-400 rounded-full animate-twinkle" />
      <div className="absolute top-40 left-[30%] w-2 h-2 bg-yellow-400 rounded-full animate-twinkle" style={{animationDelay: '0.5s'}} />
      <div className="absolute top-32 right-[25%] w-2 h-2 bg-amber-300 rounded-full animate-twinkle" style={{animationDelay: '1s'}} />
      <div className="absolute top-48 right-[35%] w-3 h-3 bg-yellow-300 rounded-full animate-twinkle" style={{animationDelay: '1.5s'}} />
      <div className="absolute bottom-32 left-[15%] w-2 h-2 bg-amber-200 rounded-full animate-twinkle" style={{animationDelay: '2s'}} />
      
      {/* Ramadan Lanterns */}
      <div className="absolute top-60 left-[25%] animate-drift" style={{animationDelay: '0.8s'}}>
        <div className="w-10 h-16 bg-gradient-to-b from-amber-400 to-amber-600 rounded-t-full relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-amber-700" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-amber-700" />
        </div>
      </div>
      
      <div className="absolute top-72 right-[20%] animate-drift" style={{animationDelay: '5s'}}>
        <div className="w-8 h-12 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-t-full relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-emerald-700" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-emerald-700" />
        </div>
      </div>
      
      <div className="absolute bottom-40 left-[30%] animate-drift" style={{animationDelay: '10s'}}>
        <div className="w-6 h-10 bg-gradient-to-b from-yellow-400 to-amber-500 rounded-t-full relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-yellow-600" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-yellow-600" />
        </div>
      </div>
      
      {/* Ramadan Lottie Animation */}
      <div className="absolute top-32 left-[5%] w-32 h-32 animate-float opacity-80" style={{animationDelay: '2s'}}>
        <LottieReactComponent 
          src="/animations/ramadan-lantern.json" 
          className="w-full h-full"
        />
      </div>
      
      {/* Crescent Moon Lottie Animation */}
      <div className="absolute top-20 right-[15%] w-40 h-40 animate-float opacity-70" style={{animationDelay: '3s'}}>
        <LottieReactComponent 
          src="/animations/crescent-moon.json" 
          className="w-full h-full"
        />
      </div>
      
      {/* Islamic Geometric Patterns */}
      <div className="absolute top-72 left-[10%] w-20 h-20 border-2 border-emerald-200/20 rotate-45 animate-float" style={{animationDelay: '3s'}} />
      <div className="absolute bottom-60 right-[15%] w-16 h-16 border-2 border-amber-200/20 rotate-45 animate-float" style={{animationDelay: '4s'}} />
      <div className="absolute top-40 right-[40%] w-12 h-12 border-2 border-emerald-200/20 rotate-45 animate-float" style={{animationDelay: '2s'}} />
      
      {/* Abstract Geometric Shapes */}
      <div className="absolute top-20 left-[40%] w-8 h-8 bg-gradient-to-br from-emerald-300/10 to-amber-300/10 animate-rotate" />
      <div className="absolute bottom-20 right-[30%] w-6 h-6 bg-gradient-to-br from-amber-300/10 to-emerald-300/10 animate-rotate" style={{animationDelay: '5s'}} />
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamic-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="url(#gradient)" opacity="0.3"/>
              <path d="M30 10 L40 30 L30 50 L20 30 Z" fill="none" stroke="url(#gradient)" strokeWidth="0.5" opacity="0.2"/>
            </pattern>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
        </svg>
      </div>
    </div>
  );
}
