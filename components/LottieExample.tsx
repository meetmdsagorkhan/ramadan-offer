'use client';

import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const LottieExample = () => {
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

  return (
    <div className="p-8 bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl">
      <h3 className="text-xl font-bold text-emerald-900 mb-4">Lottie Animation Example</h3>
      
      <div className="flex justify-center items-center h-64 bg-white rounded-xl shadow-lg">
        <DotLottieReact
          src="path/to/animation.lottie"
          loop
          autoplay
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
      
      <p className="text-sm text-emerald-700 mt-4 text-center">
        Replace "path/to/animation.lottie" with your actual Lottie file path
      </p>
    </div>
  );
};

export default LottieExample;
