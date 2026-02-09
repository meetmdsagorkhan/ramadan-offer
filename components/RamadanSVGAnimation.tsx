import React from 'react';

export default function RamadanSVGAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg 
        className="w-full h-full" 
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.3"/>
            <stop offset="50%" stopColor="#fef3c7" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.3"/>
          </linearGradient>
          
          <radialGradient id="glow1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
          </radialGradient>
          
          <radialGradient id="glow2">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
          </radialGradient>
          
          <linearGradient id="lantern1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24"/>
            <stop offset="100%" stopColor="#d97706"/>
          </linearGradient>
          
          <linearGradient id="lantern2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399"/>
            <stop offset="100%" stopColor="#059669"/>
          </linearGradient>
        </defs>
        
        {/* Background */}
        <rect width="1920" height="1080" fill="url(#bgGradient)"/>
        
        {/* Glowing Orbs */}
        <circle cx="1600" cy="200" r="300" fill="url(#glow1)">
          <animate attributeName="r" values="250;350;250" dur="4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="4s" repeatCount="indefinite"/>
        </circle>
        
        <circle cx="300" cy="880" r="250" fill="url(#glow2)">
          <animate attributeName="r" values="200;300;200" dur="4s" begin="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="4s" begin="2s" repeatCount="indefinite"/>
        </circle>
        
        {/* Crescent Moon */}
        <g transform="translate(1500, 150)">
          <animateTransform attributeName="transform" type="translate" values="1500,150;1500,130;1500,150" dur="8s" repeatCount="indefinite"/>
          <circle cx="0" cy="0" r="60" fill="none" stroke="#fbbf24" strokeWidth="4" opacity="0.4"/>
          <circle cx="15" cy="-5" r="50" fill="url(#bgGradient)"/>
        </g>
        
        {/* Stars */}
        <g id="star">
          <circle r="2" fill="#fbbf24">
            <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="r" values="2;3;2" dur="3s" repeatCount="indefinite"/>
          </circle>
        </g>
        
        <use href="#star" x="200" y="100"/>
        <use href="#star" x="400" y="200">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" begin="0.5s" repeatCount="indefinite"/>
        </use>
        <use href="#star" x="1200" y="150">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" begin="1s" repeatCount="indefinite"/>
        </use>
        <use href="#star" x="1400" y="300">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" begin="1.5s" repeatCount="indefinite"/>
        </use>
        <use href="#star" x="300" y="700">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="3s" begin="2s" repeatCount="indefinite"/>
        </use>
        
        {/* Ramadan Lanterns */}
        <g id="lantern-amber">
          <animateTransform attributeName="transform" type="translate" values="0,0;30,-15;-20,10;15,-5;0,0" dur="20s" repeatCount="indefinite"/>
          <rect x="-15" y="-30" width="30" height="40" fill="url(#lantern1)" rx="15" ry="15"/>
          <rect x="-10" y="-35" width="20" height="5" fill="#92400e"/>
          <rect x="-12" y="5" width="24" height="2" fill="#92400e"/>
          <ellipse cx="0" cy="-10" rx="8" ry="12" fill="#fef3c7" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4s" repeatCount="indefinite"/>
          </ellipse>
        </g>
        
        <g id="lantern-green">
          <animateTransform attributeName="transform" type="translate" values="0,0;-25,15;20,-10;-15,5;0,0" dur="20s" begin="5s" repeatCount="indefinite"/>
          <rect x="-12" y="-25" width="24" height="32" fill="url(#lantern2)" rx="12" ry="12"/>
          <rect x="-8" y="-29" width="16" height="4" fill="#064e3b"/>
          <rect x="-10" y="3" width="20" height="2" fill="#064e3b"/>
          <ellipse cx="0" cy="-8" rx="6" ry="10" fill="#d1fae5" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4s" begin="2s" repeatCount="indefinite"/>
          </ellipse>
        </g>
        
        <use href="#lantern-amber" x="400" y="500"/>
        <use href="#lantern-green" x="1400" y="600"/>
        <use href="#lantern-amber" x="800" y="700"/>
        
        {/* Geometric Patterns */}
        <g id="geometric-square">
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="30s" repeatCount="indefinite"/>
          <rect x="-20" y="-20" width="40" height="40" fill="none" stroke="#10b981" strokeWidth="2" opacity="0.2"/>
        </g>
        
        <g id="geometric-diamond">
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="30s" begin="5s" repeatCount="indefinite"/>
          <rect x="-15" y="-15" width="30" height="30" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.2" transform="rotate(45)"/>
        </g>
        
        <use href="#geometric-square" x="200" y="600"/>
        <use href="#geometric-diamond" x="1600" y="400"/>
        <use href="#geometric-square" x="1000" y="200"/>
        
        {/* Islamic Pattern Overlay */}
        <g opacity="0.15">
          <pattern id="pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <circle cx="60" cy="60" r="3" fill="#10b981"/>
            <path d="M60 20 L80 60 L60 100 L40 60 Z" fill="none" stroke="#f59e0b" strokeWidth="1"/>
          </pattern>
          <rect width="1920" height="1080" fill="url(#pattern)"/>
        </g>
      </svg>
    </div>
  );
}
