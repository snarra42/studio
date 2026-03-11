"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { id: 1, image: "/wedding_1.png", title: "Royal Union", category: "Weddings" },
  { id: 2, image: "/maternity_1.png", title: "Eternal Bloom", category: "Maternity" },
  { id: 3, image: "/newborn_1.png", title: "First Breath", category: "Newborn" },
  { id: 4, image: "/portrait_1.png", title: "Gold & Ivory", category: "Portraits" },
  { id: 5, image: "/wedding_2.png", title: "The Bride", category: "Weddings" },
  { id: 6, image: "/wedding_3.png", title: "Sacred Vows", category: "Weddings" },
  { id: 7, image: "/maternity_2.png", title: "New Life", category: "Maternity" },
  { id: 8, image: "/newborn_2.png", title: "Sweet Slumber", category: "Newborn" },
  { id: 9, image: "/portrait_2.png", title: "Visionary", category: "Portraits" },
  { id: 10, image: "/wedding_4.png", title: "Eternal Walk", category: "Weddings" },
];

export default function HorizontalParallax() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !containerRef.current) return;

      const totalWidth = sectionRef.current.offsetWidth;
      const viewportWidth = window.innerWidth;
      const scrollDistance = totalWidth - viewportWidth;

      // Pinning logic
      const pin = gsap.to(sectionRef.current, {
        x: () => -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 0.5,
          start: "top top",
          end: () => `+=${scrollDistance}`,
          invalidateOnRefresh: true,
        },
      });

      // Title Parallax / Fade
      gsap.to(".journey-title", {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "top -20%",
          scrub: true,
        },
      });

      // Parallax effect for images
      gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.4, x: -50 },
          {
            scale: 1,
            x: 50,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: pin,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="gallery" ref={containerRef} className="bg-black-deep overflow-hidden">
      <div className="relative h-screen flex flex-col justify-center">
        {/* Title Section - Fades as we scroll */}
        <div className="journey-title absolute inset-0 flex items-center px-[8vw] md:px-[10vw] z-10 pointer-events-none">
          <div className="flex flex-col gap-4">
            <span className="text-gold-warm font-body uppercase tracking-[0.5em] text-[10px] md:text-xs">Explore the legacy</span>
            <h2 className="text-7xl md:text-[12vw] font-display text-white-ivory leading-none">
              The <i className="font-light">Journey</i>
            </h2>
          </div>
        </div>

        {/* Horizontal Container */}
        <div ref={sectionRef} className="flex gap-10 md:gap-32 py-20 px-[8vw] md:px-[40vw] w-fit items-center h-full">
          {galleryItems.map((item, i) => (
            <div key={item.id} className="relative group w-[80vw] md:w-[45vw] flex-shrink-0">
              <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-zinc-900 border border-white-ivory/5">
                <div className="parallax-img absolute inset-[-20%] z-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 45vw"
                    className="object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                    onError={(e: any) => {
                      e.currentTarget.src = "/hero_bg.png";
                    }}
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black-deep via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                  <span className="text-gold-warm font-body text-[8px] md:text-[10px] uppercase tracking-[0.4em] mb-2 md:mb-3 block opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                    0{i + 1} / Collection
                  </span>
                  <h3 className="text-3xl md:text-5xl font-display text-white-ivory mb-1 md:mb-2 overflow-hidden">
                    <span className="inline-block translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                      {item.title}
                    </span>
                  </h3>
                  <p className="text-white-ivory/40 font-body text-[10px] md:text-xs uppercase tracking-widest italic opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                    {item.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          <div className="w-[40vw] flex items-center justify-center pr-[10vw]">
              <div className="text-center group cursor-pointer">
                  <h3 className="text-white-ivory font-display text-3xl md:text-6xl mb-8">End of <br/> <i className="text-gold-warm font-light">Gallery</i></h3>
                   <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-gold-warm/20 flex items-center justify-center group-hover:bg-gold-warm group-hover:border-gold-warm transition-all duration-500 mx-auto">
                      <ArrowRight className="text-gold-warm group-hover:text-black-deep transition-colors" size={32} />
                   </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
