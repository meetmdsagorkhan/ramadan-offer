'use client';

import React from 'react';

export default function ConfettiAnimation() {
  return (
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="confetti1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24"/>
          <stop offset="100%" stopColor="#f59e0b"/>
        </linearGradient>
        <linearGradient id="confetti2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399"/>
          <stop offset="100%" stopColor="#10b981"/>
        </linearGradient>
        <linearGradient id="confetti3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f472b6"/>
          <stop offset="100%" stopColor="#ec4899"/>
        </linearGradient>
      </defs>
      
      {/* Confetti pieces */}
      <g id="confetti-piece">
        <rect width="8" height="4" rx="1">
          <animateTransform attributeName="transform" type="rotate" from="0 4 2" to="360 4 2" dur="3s" repeatCount="indefinite"/>
        </rect>
      </g>
      
      {/* Multiple confetti pieces with different positions and animations */}
      <use href="#confetti-piece" x="100" y="50" fill="url(#confetti1)">
        <animate attributeName="y" values="50;1080;50" dur="8s" repeatCount="indefinite"/>
        <animate attributeName="x" values="100;150;100" dur="8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="8s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="300" y="100" fill="url(#confetti2)">
        <animate attributeName="y" values="100;1080;100" dur="7s" begin="1s" repeatCount="indefinite"/>
        <animate attributeName="x" values="300;250;300" dur="7s" begin="1s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="7s" begin="1s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="500" y="30" fill="url(#confetti3)">
        <animate attributeName="y" values="30;1080;30" dur="9s" begin="2s" repeatCount="indefinite"/>
        <animate attributeName="x" values="500;550;500" dur="9s" begin="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="9s" begin="2s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="700" y="80" fill="url(#confetti1)">
        <animate attributeName="y" values="80;1080;80" dur="6s" begin="0.5s" repeatCount="indefinite"/>
        <animate attributeName="x" values="700;650;700" dur="6s" begin="0.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="6s" begin="0.5s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="900" y="120" fill="url(#confetti2)">
        <animate attributeName="y" values="120;1080;120" dur="8s" begin="1.5s" repeatCount="indefinite"/>
        <animate attributeName="x" values="900;950;900" dur="8s" begin="1.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="8s" begin="1.5s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="1100" y="60" fill="url(#confetti3)">
        <animate attributeName="y" values="60;1080;60" dur="7s" begin="2.5s" repeatCount="indefinite"/>
        <animate attributeName="x" values="1100;1050;1100" dur="7s" begin="2.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="7s" begin="2.5s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="1300" y="90" fill="url(#confetti1)">
        <animate attributeName="y" values="90;1080;90" dur="9s" begin="3s" repeatCount="indefinite"/>
        <animate attributeName="x" values="1300;1350;1300" dur="9s" begin="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="9s" begin="3s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="1500" y="40" fill="url(#confetti2)">
        <animate attributeName="y" values="40;1080;40" dur="6s" begin="3.5s" repeatCount="indefinite"/>
        <animate attributeName="x" values="1500;1450;1500" dur="6s" begin="3.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="6s" begin="3.5s" repeatCount="indefinite"/>
      </use>
      
      <use href="#confetti-piece" x="1700" y="110" fill="url(#confetti3)">
        <animate attributeName="y" values="110;1080;110" dur="8s" begin="4s" repeatCount="indefinite"/>
        <animate attributeName="x" values="1700;1750;1700" dur="8s" begin="4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="8s" begin="4s" repeatCount="indefinite"/>
      </use>
      
      {/* Star shapes */}
      <g id="star-confetti">
        <path d="M0,-8 L2.4,-2.4 L8,-0 L2.4,2.4 L0,8 L-2.4,2.4 L-8,0 L-2.4,-2.4 Z">
          <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="4s" repeatCount="indefinite"/>
        </path>
      </g>
      
      <use href="#star-confetti" x="200" y="150" fill="#fbbf24">
        <animate attributeName="y" values="150;1080;150" dur="10s" begin="0.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="10s" begin="0.8s" repeatCount="indefinite"/>
      </use>
      
      <use href="#star-confetti" x="600" y="200" fill="#34d399">
        <animate attributeName="y" values="200;1080;200" dur="8s" begin="1.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="8s" begin="1.8s" repeatCount="indefinite"/>
      </use>
      
      <use href="#star-confetti" x="1000" y="180" fill="#f472b6">
        <animate attributeName="y" values="180;1080;180" dur="9s" begin="2.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="9s" begin="2.8s" repeatCount="indefinite"/>
      </use>
      
      <use href="#star-confetti" x="1400" y="160" fill="#fbbf24">
        <animate attributeName="y" values="160;1080;160" dur="7s" begin="3.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="7s" begin="3.8s" repeatCount="indefinite"/>
      </use>
    </svg>
  );
}
