"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Abstract Large Text Parallax
      gsap.to(".abstract-text", {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        },
      });

      // Image Reveal & Parallax
      gsap.from(imgRef.current, {
        clipPath: "inset(100% 0 0 0)",
        duration: 2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      gsap.to(".portrait-parallax", {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        },
      });

      // Fade in content
      gsap.from(contentRef.current, {
        opacity: 0,
        x: 40,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative min-h-screen py-32 bg-black-deep overflow-hidden">
      {/* Background Abstract Typography */}
      <div className="abstract-text absolute top-1/4 left-0 whitespace-nowrap select-none pointer-events-none opacity-[0.02]">
        <h2 className="text-[30vw] font-display font-bold text-white-ivory leading-none">
          VISION ART STORY VISION ART STORY
        </h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Left: Portait with Abstract Frame */}
          <div className="relative w-full lg:w-1/2">
            <div ref={imgRef} className="relative aspect-[3/4] max-w-[500px] mx-auto overflow-hidden border border-white-ivory/5 backdrop-blur-3xl">
              <div className="portrait-parallax absolute inset-[-10%]">
                <Image
                  src="/about_portrait.png"
                  alt="Himanshu Babu"
                  fill
                  className="object-cover grayscale"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black-deep/60 to-transparent" />
            </div>
            {/* Decorative Gold Elements */}
            <div className="absolute top-12 -right-6 w-px h-64 bg-gold-warm/40 hidden lg:block" />
            <div className="absolute -bottom-6 left-12 h-px w-64 bg-gold-warm/40 hidden lg:block" />
          </div>

          {/* Right: Bio Content */}
          <div ref={contentRef} className="w-full lg:w-1/2 space-y-10">
            <div>
              <span className="text-gold-warm font-body uppercase tracking-[0.4em] text-xs mb-6 block">
                The Visionary
              </span>
              <h2 className="text-5xl md:text-8xl font-display text-white-ivory mb-8 leading-none">
                Himanshu <br /> <i className="font-light text-gold-warm">Babu</i>
              </h2>
              <div className="w-20 h-px bg-gold-warm/30 mb-8" />
              <p className="text-white-ivory/60 font-body text-lg leading-relaxed italic max-w-lg">
                &quot;Photography is an art of observation. It has little to do with the things you see and everything to do with the way you see them.&quot;
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-2">
                <span className="text-white-ivory/30 font-body text-[10px] uppercase tracking-[0.3em]">Captured</span>
                <p className="text-4xl font-display text-gold-warm">500+</p>
                <p className="text-white-ivory/40 font-body text-[10px] uppercase tracking-widest italic">Families</p>
              </div>
              <div className="space-y-2">
                <span className="text-white-ivory/30 font-body text-[10px] uppercase tracking-[0.3em]">Artistry</span>
                <p className="text-4xl font-display text-gold-warm">15+</p>
                <p className="text-white-ivory/40 font-body text-[10px] uppercase tracking-widest italic">Years</p>
              </div>
            </div>

            <div className="pt-8">
              <p className="text-white-ivory/60 font-body text-sm leading-relaxed max-w-lg">
                Specializing in luxury Indian weddings, professional maternity and newborn shoots. Based in the spiritual heart of Tirupati, available for travel globally to document your most precious legacies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
