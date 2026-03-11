"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Maternity() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".maternity-reveal", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      gsap.to(".maternity-img", {
        scale: 1.1,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: true,
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="maternity" ref={sectionRef} className="relative min-h-screen flex items-center bg-black-deep overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full h-full min-h-screen">
        {/* Left: Huge Cinematic Photo with Mask */}
        <div className="relative w-full lg:w-[60%] min-h-[50vh] lg:min-h-screen overflow-hidden">
          <div className="maternity-img absolute inset-[-10%]">
            <Image
              src="/maternity_1.png"
              alt="Cinematic Maternity"
              fill
              className="object-cover grayscale"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black-deep/60 via-transparent to-black-deep" />
        </div>

        {/* Right: Content */}
        <div className="w-full lg:w-[40%] flex items-center p-12 md:p-24 bg-black-deep border-l border-white-ivory/5">
          <div className="max-w-md">
            <span className="maternity-reveal text-gold-warm font-body uppercase tracking-[0.5em] text-[10px] mb-8 block">
              The Journey of Life
            </span>
            <h2 className="maternity-reveal text-6xl md:text-8xl font-display text-white-ivory mb-10 leading-none">
              Grace in <br /> <i className="font-light italic text-gold-warm">Waiting</i>
            </h2>
            <div className="maternity-reveal w-12 h-[2px] bg-gold-warm/40 mb-10" />
            <p className="maternity-reveal text-white-ivory/60 font-body text-lg mb-12 leading-relaxed italic">
              Capturing the ethereal beauty of motherhood. Our sessions are designed to celebrate the strength and anticipation of a new legacy.
            </p>
            <a href="#contact" className="maternity-reveal group text-gold-warm font-body uppercase tracking-[0.4em] text-[10px] flex items-center gap-4">
              Explore Maternity Art
              <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Newborn() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".newborn-reveal", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="newborn" ref={sectionRef} className="relative min-h-screen flex items-center bg-black-deep overflow-hidden">
      <div className="flex flex-col lg:flex-row-reverse w-full h-full min-h-screen">
        {/* Right: Huge Cinematic Photo */}
        <div className="relative w-full lg:w-[60%] min-h-[50vh] lg:min-h-screen overflow-hidden">
          <div className="absolute inset-[-5%]">
            <Image
              src="/newborn_1.png"
              alt="Cinematic Newborn"
              fill
              className="object-cover grayscale"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-l from-black-deep/60 via-transparent to-black-deep" />
        </div>

        {/* Left: Content */}
        <div className="w-full lg:w-[40%] flex items-center p-12 md:p-24 bg-black-deep text-right border-r border-white-ivory/5">
          <div className="max-w-md ml-auto">
            <span className="newborn-reveal text-gold-warm font-body uppercase tracking-[0.5em] text-[10px] mb-8 block">
              The First Breath
            </span>
            <h2 className="newborn-reveal text-6xl md:text-8xl font-display text-white-ivory mb-10 leading-none">
              Tiny <br /> <i className="font-light italic text-gold-warm">Wonders</i>
            </h2>
            <div className="newborn-reveal w-12 h-[2px] bg-gold-warm/40 mb-10 ml-auto" />
            <p className="newborn-reveal text-white-ivory/60 font-body text-lg mb-12 leading-relaxed italic">
              The first few days are fleeting. We preserve those pure, innocent moments with soft textures and infinite care.
            </p>
                        <a href="#contact" className="newborn-reveal group text-gold-warm font-body uppercase tracking-[0.4em] text-[10px] flex items-center gap-4 ml-auto">
              Book Newborn Session
              <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-2 transition-transform" />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
