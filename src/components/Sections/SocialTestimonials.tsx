"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Play, Star, Quote, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

const reels = [
  { id: 1, image: "/wedding_1.png", title: "Love Story", type: "Trending", x: "10%", y: "10%", scale: 1 },
  { id: 2, image: "/wedding_2.png", title: "The Teaser", type: "Top Reel", x: "60%", y: "40%", scale: 1.1 },
  { id: 3, image: "/maternity_1.png", title: "Grace", type: "Bespoke", x: "20%", y: "60%", scale: 0.9 },
];

const testimonials = [
  {
    name: "Meghna Reddy",
    text: "Himanshu didn't just take photos; he captured the soul of our wedding. Every time we look at the album, we relive the magic.",
    role: "Bride",
  },
  {
    name: "Priya Sharma",
    text: "The maternity shoot was so comfortable and artistic. I felt like a queen. The photos are fine-art pieces I will cherish.",
    role: "Mother",
  },
  {
    name: "Vikram Malhotra",
    text: "Professional, visionary, and incredibly talented. The team was invisible but managed to capture every raw emotion.",
    role: "Groom",
  },
];

export function InstagramReels() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Animation
      gsap.from(".reel-card", {
        y: 100,
        opacity: 0,
        rotate: 5,
        stagger: 0.2,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      // Floating animation
      gsap.to(".reel-card", {
        y: "-=20",
        x: "+=10",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
             amount: 1,
             from: "random"
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="reels" ref={sectionRef} className="py-24 md:py-48 bg-black-deep relative overflow-hidden min-h-[140vh] md:min-h-[120vh]">
      {/* Immersive Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <h2 className="text-[40vw] font-display font-bold text-white-ivory absolute -top-20 -left-20 rotate-12">MOTION</h2>
        <h2 className="text-[40vw] font-display font-bold text-gold-warm absolute -bottom-20 -right-20 -rotate-12">STORY</h2>
      </div>

      {/* Abstract SVG Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 20 Q 50 50 100 20" stroke="#c9a96e" fill="none" strokeWidth="0.1" />
        <path d="M0 80 Q 50 50 100 80" stroke="#c9a96e" fill="none" strokeWidth="0.1" />
      </svg>

      <div className="container mx-auto relative z-10">
        <div className="mb-20 px-6">
          <span className="text-gold-warm font-body uppercase tracking-[0.5em] text-[10px] md:text-xs mb-4 block">Visual Stories</span>
          <h2 className="text-6xl md:text-9xl font-display text-white-ivory leading-none">
            Abstract <br /> <i className="font-light text-gold-warm">Reels</i>
          </h2>
        </div>

        {/* Scattered Layout with more reliable positioning */}
        <div className="relative h-[800px] md:h-[1000px] w-full">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="reel-card absolute group cursor-pointer"
              style={{ 
                left: reel.x, 
                top: reel.y, 
                width: "min(300px, 75vw)",
                transform: `scale(${reel.scale})`
              }}
            >
              <div className="relative aspect-[9/16] overflow-hidden border border-white-ivory/10 backdrop-blur-3xl grayscale group-hover:grayscale-0 transition-all duration-1000 shadow-2xl">
                <Image 
                  src={reel.image} 
                  alt={reel.title} 
                  fill 
                  sizes="(max-width: 768px) 75vw, 300px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                  onError={(e: any) => {
                    e.currentTarget.src = "/hero_bg.png";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black-deep/80 via-transparent to-transparent" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full border border-gold-warm flex items-center justify-center bg-black-deep/20 backdrop-blur-sm">
                    <Play fill="#c9a96e" className="text-gold-warm translate-x-0.5" size={24} />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                   <span className="text-gold-warm font-body text-[8px] md:text-[10px] uppercase tracking-[0.4em] mb-2 block">{reel.type}</span>
                   <h3 className="text-xl md:text-2xl font-display text-white-ivory leading-none">{reel.title}</h3>
                </div>
              </div>
            </div>
          ))}

          {/* Large Instagram Link - Positioned as an anchor */}
          <div className="absolute bottom-20 right-6 md:right-10 group cursor-pointer">
              <a href="https://instagram.com/himmus_photography" target="_blank" className="flex flex-col md:flex-row items-end md:items-center gap-4 md:gap-8 text-right">
                  <div className="flex flex-col items-end md:items-start">
                    <span className="text-gold-warm font-body text-[10px] uppercase tracking-[0.5em] mb-2">Follow the artist</span>
                    <span className="font-display text-4xl md:text-7xl text-white-ivory italic group-hover:text-gold-warm transition-colors duration-500">Join the Circle</span>
                  </div>
                  <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border border-gold-warm/20 flex items-center justify-center group-hover:bg-gold-warm transition-all duration-700 relative overflow-hidden">
                      <Instagram className="text-white-ivory group-hover:text-black-deep transition-colors relative z-10" size={40} />
                      <div className="absolute inset-0 bg-gold-warm translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                  </div>
              </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={sectionRef} className="py-48 px-6 bg-zinc-950/50 relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-gold-warm/20 animate-pulse" />
      <div className="absolute bottom-1/4 right-20 w-4 h-4 rounded-full border border-gold-warm/10 animate-ping" />

      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-gold-warm/10 select-none pointer-events-none">
            <Quote size={120} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="relative z-10"
            >
               <div className="flex justify-center gap-1 mb-12">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} size={14} fill="#c9a96e" className="text-gold-warm opacity-40" />
                 ))}
               </div>
               
               <p className="text-3xl md:text-6xl font-display text-white-ivory italic leading-[1.2] mb-16 px-4">
                 &quot;{testimonials[index].text}&quot;
               </p>

               <div className="flex flex-col items-center">
                 <h4 className="text-2xl font-display text-gold-warm mb-1">{testimonials[index].name}</h4>
                 <div className="w-8 h-px bg-gold-warm/40 mb-3" />
                 <p className="text-white-ivory/30 font-body uppercase tracking-[0.4em] text-[10px]">
                   {testimonials[index].role}
                 </p>
               </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-6 mt-24">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`group relative py-4 px-2 overflow-hidden transition-all duration-500`}
              >
                <span className={`block w-12 h-[1px] transition-all duration-500 ${index === i ? "bg-gold-warm w-16" : "bg-white-ivory/10"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
