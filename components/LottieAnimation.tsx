'use client';

import React, { useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface LottieAnimationProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function LottieAnimation({ 
  src, 
  className = "", 
  loop = true, 
  autoplay = true 
}: LottieAnimationProps) {
  const [hasError, setHasError] = useState(false);

  const onPlay = () => {
    console.log('Animation start playing');
  };

  const onPause = () => {
    console.log('Animation paused');
  };

  const onComplete = () => {
    console.log('Animation completed');
  };

  const onFrameChange = ({ currentFrame }: { currentFrame: number }) => {
    console.log('Current frame: ', currentFrame);
  };

  const onError = () => {
    console.error('Failed to load Lottie animation:', src);
    setHasError(true);
  };

  if (hasError) {
    // Fallback visual
    return (
      <div className={`${className} flex items-center justify-center bg-emerald-100/50 rounded-full border-2 border-emerald-200`}>
        <div className="text-emerald-600 text-xs font-bold">Lottie</div>
      </div>
    );
  }

  return (
    <div className={className}>
      <DotLottieReact
        src={src}
        loop={loop}
        autoplay={autoplay}
        onError={onError}
        dotLottieRefCallback={(dotLottie) => {
          if (dotLottie) {
            dotLottie.addEventListener('play', onPlay);
            dotLottie.addEventListener('pause', onPause);
            dotLottie.addEventListener('complete', onComplete);
            dotLottie.addEventListener('frame', onFrameChange);
          }
        }}
      />
    </div>
  );
}
