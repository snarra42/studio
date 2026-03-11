"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Animation
      gsap.from(".hero-char", {
        yPercent: 100,
        opacity: 0,
        rotateX: 45,
        duration: 2,
        stagger: 0.05,
        ease: "expo.out",
        delay: 0.5,
      });

      // Background Parallax & Scale
      gsap.to(bgRef.current, {
        scale: 1.2,
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Magnetic Effect for CTA
      const ctas = ctaWrapRef.current?.querySelectorAll(".magnetic-btn");
      ctas?.forEach((btn) => {
        btn.addEventListener("mousemove", (e: any) => {
          const { left, top, width, height } = btn.getBoundingClientRect();
          const x = (e.clientX - left - width / 2) * 0.4;
          const y = (e.clientY - top - height / 2) * 0.4;
          gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="hero-char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen min-h-[600px] w-full overflow-hidden flex flex-col items-center justify-center pt-20 md:pt-24"
    >
      {/* Abstract Typographic Background Layer */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
        <h2 className="text-[60vw] md:text-[40vw] font-display font-bold leading-none translate-y-[-5%]">H</h2>
      </div>

      {/* Main Background */}
      <div ref={bgRef} className="absolute inset-0 z-[-1]">
        <Image
          src="/hero_bg.png"
          alt="Cinematic Wedding"
          fill
          className="object-cover grayscale brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black-deep via-transparent to-black-deep" />
      </div>

      {/* Content Area */}
      <div className="container relative z-10 px-6 flex flex-col items-center">
        <div className="overflow-hidden mb-6 text-center">
          <h1
            ref={titleRef}
            className="text-[15vw] md:text-[12vw] xl:text-[8vw] font-display text-white-ivory leading-[0.85] tracking-tight uppercase"
          >
            <div className="overflow-hidden italic font-light opacity-60 text-[8vw] md:text-[6vw]">
              {splitText("Moments")}
            </div>
            <div className="overflow-hidden">
              {splitText("Worth")}
            </div>
            <div className="overflow-hidden text-gold-warm italic">
              {splitText("Forever")}
            </div>
          </h1>
        </div>

        <div className="mb-8 md:mb-12 h-[1px] w-24 md:w-32 bg-gold-warm/40" />

        <div ref={ctaWrapRef} className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <a href="#gallery" className="magnetic-btn px-8 md:px-10 py-4 md:py-5 bg-gold-warm text-black-deep rounded-full cursor-pointer group transition-transform">
            <span className="font-body uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs font-bold flex items-center gap-2 md:gap-3">
              Explore Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <a href="#contact" className="magnetic-btn px-6 py-2 text-white-ivory/60 hover:text-white-ivory transition-colors cursor-pointer group">
            <span className="font-body uppercase tracking-[0.3em] text-[9px] md:text-[10px] italic">
              Book the story
            </span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 right-10 md:bottom-12 md:right-12 flex items-center gap-4 rotate-90 origin-right translate-y-[-100%] scale-75 md:scale-100">
        <span className="text-[10px] text-white-ivory/30 uppercase tracking-[0.6em]">Scroll to story</span>
        <div className="w-16 md:w-20 h-px bg-white-ivory/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gold-warm animate-scroll-line" />
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll-line {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-scroll-line {
          animation: scroll-line 2.5s infinite;
        }
      `}</style>
    </section>
  );
}
