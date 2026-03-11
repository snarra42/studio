"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500);
      },
    });

    // Animate progress percentage
    const progressObj = { value: 0 };
    gsap.to(progressObj, {
      value: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.round(progressObj.value));
        if (progressRef.current) {
          progressRef.current.style.width = `${progressObj.value}%`;
        }
      },
    });

    // Exit animation
    tl.to(loaderRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "expo.inOut",
      delay: 2.8,
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black-deep"
    >
      <div className="relative mb-8 overflow-hidden">
        <h1
          ref={textRef}
          className="text-8xl md:text-9xl font-display text-gold-warm leading-none"
        >
          H
        </h1>
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-warm/20">
          <div
            ref={progressRef}
            className="h-full bg-gold-warm"
            style={{ width: "0%" }}
          ></div>
        </div>
      </div>
      
      <div className="text-white-ivory/50 font-body tracking-[0.2em] text-xs uppercase">
        {progress}%
      </div>
      
      <div className="mt-4 text-white-ivory/30 font-display italic text-sm">
        Crafting Moments...
      </div>
    </div>
  );
}
