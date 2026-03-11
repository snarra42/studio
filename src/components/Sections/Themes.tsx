"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel, Controller } from "swiper/modules";
import gsap from "gsap";
import "swiper/css";
import "swiper/css/free-mode";

const themes = [
  {
    name: "Royal Heritage",
    keywords: "Palatial / Grand / Traditional",
    image: "/theme_1.png",
    color: "#0f0d0a", // Deep Sepia/Gold
  },
  {
    name: "Bohemian Dreams",
    keywords: "Natural / Ethereal / Earthy",
    image: "/theme_2.png",
    color: "#121210", // Warm Grey
  },
  {
    name: "Minimal Elegance",
    keywords: "Clean / Sophisticated / Timeless",
    image: "/theme_3.png",
    color: "#0d0e0f", // Cool Charcoal
  },
  {
    name: "Vintage Romance",
    keywords: "Nostalgic / Antique / Classic",
    image: "/theme_4.png",
    color: "#14110e", // Antique Wood
  },
  {
    name: "Contemporary Art",
    keywords: "Urban / Edgy / High-Fashion",
    image: "/theme_5.png",
    color: "#0a0a0a", // pure black
  },
];

export default function Themes() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleSlideChange = (swiper: any) => {
    const activeTheme = themes[swiper.activeIndex];
    if (sectionRef.current) {
      gsap.to(sectionRef.current, {
        backgroundColor: activeTheme.color,
        duration: 1.2,
        ease: "power2.inOut",
      });
    }
  };

  return (
    <section 
      id="themes" 
      ref={sectionRef} 
      className="py-32 bg-black-deep transition-colors duration-1000 overflow-hidden relative"
    >
      {/* Abstract Typography Layer */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.01] pointer-events-none select-none">
        <h2 className="text-[50vw] font-display font-bold leading-none text-white-ivory">THEMES</h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 mb-20 relative z-10">
        <span className="text-gold-warm font-body uppercase tracking-[0.5em] text-xs mb-4 block">
          Creative Direction
        </span>
        <h2 className="text-6xl md:text-9xl font-display text-white-ivory leading-none">
          Signature <br /> <i className="font-light text-gold-warm">Atmospheres</i>
        </h2>
      </div>

      <div className="pl-6 md:pl-12 relative z-10">
        <Swiper
          modules={[FreeMode, Mousewheel, Controller]}
          spaceBetween={40}
          slidesPerView={"auto"}
          freeMode={true}
          mousewheel={true}
          onSlideChange={handleSlideChange}
          className="themes-swiper"
        >
          {themes.map((theme, i) => (
            <SwiperSlide key={theme.name} className="!w-[320px] md:!w-[500px]">
              <div className="group relative aspect-[3/4] overflow-hidden border border-white-ivory/5 backdrop-blur-3xl">
                <Image
                  src={theme.image}
                  alt={theme.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black-deep/90 via-black-deep/20 to-transparent opacity-80" />
                
                <div className="absolute bottom-12 left-12 right-12">
                  <span className="text-gold-warm font-body text-[10px] uppercase tracking-[0.5em] mb-4 block">
                    0{i + 1} / Direction
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display text-white-ivory mb-3 leading-none">
                    {theme.name}
                  </h3>
                  <div className="h-px w-0 group-hover:w-full bg-gold-warm/40 transition-all duration-700 mb-4" />
                  <p className="text-white-ivory/40 font-body text-[10px] uppercase tracking-[0.3em] font-bold">
                    {theme.keywords}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .themes-swiper .swiper-slide {
          height: auto;
        }
      `}</style>
    </section>
  );
}
