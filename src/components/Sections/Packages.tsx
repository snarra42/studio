"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

const packages = [
  {
    name: "The Essential",
    price: "₹75,000",
    description: "Capturing the core magic of your celebration.",
    features: ["6 Hours Coverage", "250+ Retouched Photos", "Standard Photo Book", "Online Gallery"],
    type: "Classic",
  },
  {
    name: "The Signature",
    price: "₹1,50,000",
    description: "The complete cinematic documentary experience.",
    features: ["Full Day Coverage", "500+ Retouched Photos", "Premium Flush Mount Album", "Cinematic Teaser", "USB Keepsake"],
    featured: true,
    type: "Bespoke",
  },
  {
    name: "The Majestic",
    price: "₹2,50,000",
    description: "Luxury fine-art legacy for generations.",
    features: ["Multi-day Coverage", "All Deliverables", "2 Luxury Albums", "4K Long Film", "Hardcover Photo Book", "Drone Coverage"],
    type: "Royal",
  },
];

export default function Packages() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".package-row", {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="packages" ref={sectionRef} className="py-48 px-6 md:px-12 bg-black-deep relative overflow-hidden">
      {/* Abstract Background Typography */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.01] pointer-events-none select-none">
        <h2 className="text-[40vw] font-display font-bold text-white-ivory rotate-90 leading-none">INVEST</h2>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="mb-24">
          <span className="text-gold-warm font-body uppercase tracking-[0.5em] text-xs mb-4 block">The Investment</span>
          <h2 className="text-6xl md:text-9xl font-display text-white-ivory leading-none">
            Legacy <br /> <i className="font-light text-gold-warm">Artistry</i>
          </h2>
        </div>

        <div className="space-y-0">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className="package-row group relative border-t border-white-ivory/10 transition-colors duration-700 hover:bg-white-ivory/[0.02]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-4 items-center py-12 md:py-20 gap-8 px-4 md:px-0">
                {/* Name & Type */}
                <div className="flex flex-col">
                  <span className="text-gold-warm font-body text-[10px] uppercase tracking-[0.4em] mb-3">0{i+1} / {pkg.type}</span>
                  <h3 className="text-3xl md:text-5xl font-display text-white-ivory group-hover:text-gold-warm transition-colors duration-500">
                    {pkg.name}
                  </h3>
                </div>

                {/* Features (Condensed) */}
                <div className="lg:col-span-2">
                   <p className="text-white-ivory/60 font-body text-sm mb-6 italic max-w-sm">
                     {pkg.description}
                   </p>
                   <div className="flex flex-wrap gap-4">
                     {pkg.features.slice(0, 3).map((f, fi) => (
                       <span key={fi} className="text-[10px] uppercase tracking-widest text-white-ivory/30 border border-white-ivory/5 px-3 py-1 rounded-full">
                         {f}
                       </span>
                     ))}
                     {pkg.features.length > 3 && (
                       <span className="text-[10px] uppercase tracking-widest text-gold-warm/40 font-bold px-3 py-1">
                         +{pkg.features.length - 3} More
                       </span>
                     )}
                   </div>
                </div>

                {/* Price & CTA */}
                <div className="flex flex-col items-start lg:items-end gap-6">
                   <div className="text-right">
                     <span className="text-white-ivory/20 font-body text-[10px] uppercase tracking-widest block mb-1">Starting from</span>
                     <p className="text-4xl md:text-5xl font-display text-white-ivory">{pkg.price}</p>
                   </div>
                   <a href="#contact" className="flex items-center gap-3 text-gold-warm font-body uppercase tracking-[0.3em] text-[10px] group/btn">
                     Book Session <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                   </a>
                </div>
              </div>

              {/* Hover Visual: Featured Tag */}
              {pkg.featured && (
                <div className="absolute top-8 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold-warm text-black-deep font-body text-[9px] uppercase font-bold tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-opacity">
                  Most Coveted
                </div>
              )}
            </div>
          ))}
          <div className="border-t border-white-ivory/10" />
        </div>

        <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-12 border border-white-ivory/5 p-12 backdrop-blur-3xl">
           <div className="max-w-md">
             <h4 className="text-2xl font-display text-white-ivory mb-2">Bespoke Production</h4>
             <p className="text-white-ivory/40 font-body text-xs leading-relaxed uppercase tracking-widest italic">
               Alternative curation and multi-day travel sessions are crafted upon personal consultation.
             </p>
           </div>
           <a href="#contact" className="px-12 py-5 bg-white-ivory text-black-deep font-body uppercase tracking-[0.4em] text-xs font-bold hover:bg-gold-warm transition-colors">
             Contact for Quote
           </a>
        </div>
      </div>
    </section>
  );
}
