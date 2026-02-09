'use client';

import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface SimpleLottieProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function SimpleLottie({ 
  src, 
  className = "", 
  loop = true, 
  autoplay = true 
}: SimpleLottieProps) {
  return (
    <div className={className}>
      <DotLottieReact
        src={src}
        loop={loop}
        autoplay={autoplay}
      />
    </div>
  );
}
