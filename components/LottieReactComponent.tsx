'use client';

import React from 'react';
import Lottie from 'lottie-react';
import ramadanAnim from './ramadan-lantern.json';
import moonAnim from './crescent-moon.json';

interface LottieReactProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function LottieReactComponent({ 
  src, 
  className = "", 
  loop = true, 
  autoplay = true 
}: LottieReactProps) {
  // Determine which animation data to use based on src
  const getAnimationData = () => {
    if (src.includes('ramadan-lantern')) {
      return ramadanAnim;
    } else if (src.includes('crescent-moon')) {
      return moonAnim;
    }
    return null;
  };

  const animationData = getAnimationData();

  if (!animationData) {
    return (
      <div className={`${className} flex items-center justify-center bg-emerald-100/50 rounded-full border-2 border-emerald-200`}>
        <div className="text-emerald-600 text-xs font-bold">Lottie</div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
      />
    </div>
  );
}
