"use client";

import { Instagram, Youtube, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const magneticSubmitRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered fade in animation
      gsap.from(".contact-fade", {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });

      // Magnetic effect logic for the submit button
      const btn = magneticSubmitRef.current;
      if (!btn) return;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const mouseX = e.clientX - (rect.left + rect.width / 2);
        const mouseY = e.clientY - (rect.top + rect.height / 2);

        gsap.to(btn, {
          x: mouseX * 0.3,
          y: mouseY * 0.3,
          duration: 0.4,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.3)",
        });
      };

      btn.addEventListener("mousemove", handleMouseMove);
      btn.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        btn.removeEventListener("mousemove", handleMouseMove);
        btn.removeEventListener("mouseleave", handleMouseLeave);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-32 md:py-64 px-6 md:px-24 bg-black-deep relative overflow-hidden"
    >
      {/* Background Subtle Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.02]">
        <h2 className="text-[50vw] font-display font-bold leading-none text-white-ivory">GHOST</h2>
      </div>

      <div ref={containerRef} className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 items-start">

          {/* LEFT COLUMN: Narrative & Details */}
          <div className="flex flex-col">
            <div className="contact-fade mb-6">
              <span className="text-gold-warm font-body uppercase tracking-[0.6em] text-[10px] md:text-xs">Establish Contact</span>
            </div>

            <h2 className="contact-fade text-[12vw] lg:text-[7vw] font-display leading-[1] text-white-ivory uppercase mb-16">
              Begin <br />
              <span className="italic font-light text-gold-warm">Your</span> <br />
              Story
            </h2>

            <div className="contact-fade space-y-12 border-l border-gold-warm/20 pl-10 mt-10">
              <div className="group">
                <p className="text-xs uppercase tracking-[0.4em] text-white-ivory/30 mb-4 group-hover:text-gold-warm transition-colors duration-500">The Studio Location</p>
                <p className="font-display text-xl md:text-2xl text-white-ivory/80 italic leading-relaxed">
                  1-2-76s/1, Chinagunta Katta, <br />
                  Tirupati, AP 517501
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                <div className="group">
                  <p className="text-xs uppercase tracking-[0.4em] text-white-ivory/30 mb-4 group-hover:text-gold-warm transition-colors duration-500">Speak Directly</p>
                  <p className="font-display text-xl md:text-2xl text-white-ivory/80 tracking-tight">+91 9908653270</p>
                </div>
                <div className="group">
                  <p className="text-xs uppercase tracking-[0.4em] text-white-ivory/30 mb-4 group-hover:text-gold-warm transition-colors duration-500">Digital Atelier</p>
                  <p className="font-display text-xl md:text-2xl text-white-ivory/80 tracking-tight">himmuphotography@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Luxury Inquiry Form */}
          <div className="flex flex-col">
            <form className="space-y-16 lg:space-y-24 w-full">
              {/* Field 01: Full Name */}
              <div className="contact-fade group flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.5em] text-white-ivory/40 group-focus-within:text-gold-warm/60 transition-colors">01. Who are you?</label>
                <input
                  type="text"
                  placeholder="ENTER YOUR FULL NAME"
                  className="w-full bg-transparent border-b border-white-ivory/10 pb-6 text-2xl md:text-3xl font-display text-white-ivory placeholder:text-white-ivory/5 outline-none focus:border-gold-warm transition-all duration-700"
                />
              </div>

              {/* Field 02 & 03: Contact Details */}
              <div className="contact-fade grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                <div className="group flex flex-col gap-4">
                  <label className="text-[10px] uppercase tracking-[0.5em] text-white-ivory/40 group-focus-within:text-gold-warm/60 transition-colors">02. Telephone</label>
                  <input
                    type="tel"
                    placeholder="+91 — PHONE"
                    className="w-full bg-transparent border-b border-white-ivory/10 pb-6 text-xl md:text-2xl font-display text-white-ivory placeholder:text-white-ivory/5 outline-none focus:border-gold-warm transition-all duration-700"
                  />
                </div>
                <div className="group flex flex-col gap-4">
                  <label className="text-[10px] uppercase tracking-[0.5em] text-white-ivory/40 group-focus-within:text-gold-warm/60 transition-colors">03. Digital Mail</label>
                  <input
                    type="email"
                    placeholder="YOU@EXAMPLE.COM"
                    className="w-full bg-transparent border-b border-white-ivory/10 pb-6 text-xl md:text-2xl font-display text-white-ivory placeholder:text-white-ivory/5 outline-none focus:border-gold-warm transition-all duration-700"
                  />
                </div>
              </div>

              {/* Field 04: Occasion */}
              <div className="contact-fade group flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.5em] text-white-ivory/40 group-focus-within:text-gold-warm/60 transition-colors">04. The Occasion</label>
                <div className="relative">
                  <select className="w-full bg-transparent border-b border-white-ivory/10 pb-6 text-xl md:text-2xl font-display text-white-ivory appearance-none cursor-pointer outline-none focus:border-gold-warm transition-all duration-700">
                    <option className="bg-black-deep">WEDDING DOCUMENTATION</option>
                    <option className="bg-black-deep">MATERNITY ARTISTRY</option>
                    <option className="bg-black-deep">NEWBORN LEGACY</option>
                    <option className="bg-black-deep">BESPOKE PORTRAITURE</option>
                  </select>
                  <div className="absolute right-0 bottom-8 pointer-events-none text-gold-warm/40 group-hover:text-gold-warm transition-colors">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Field 05: Vision */}
              <div className="contact-fade group flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.5em] text-white-ivory/40 group-focus-within:text-gold-warm/60 transition-colors">05. Vision & Legacy</label>
                <textarea
                  rows={2}
                  placeholder="DESCRIBE YOUR CREATIVE DIRECTION..."
                  className="w-full bg-transparent border-b border-white-ivory/10 pb-6 text-xl md:text-2xl font-display text-white-ivory placeholder:text-white-ivory/5 outline-none resize-none focus:border-gold-warm transition-all duration-700"
                />
              </div>

              {/* Compact Magnetic Button */}
              <div className="contact-fade pt-10">
                <button
                  ref={magneticSubmitRef}
                  className="group relative inline-flex items-center gap-6 px-12 py-6 bg-white-ivory text-black-deep font-body font-bold uppercase tracking-[0.6em] text-[10px] md:text-xs transition-colors hover:bg-gold-warm duration-500 overflow-hidden"
                >
                  <span className="relative z-10 transition-colors">Transmit Inquiry</span>
                  <div className="relative z-10 transition-transform duration-500 group-hover:translate-x-3">
                    <ArrowRight size={14} />
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-black-deep py-24 px-6 md:px-24 border-t border-white-ivory/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 items-center mb-24">
          {/* Logo Section */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h3 className="text-4xl font-display text-white-ivory tracking-tighter uppercase mb-4">Himmus</h3>
            <p className="text-gold-warm/60 font-body text-[10px] uppercase tracking-[0.6em]">Photography Artisans</p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-10 md:gap-14">
            <a href="#gallery" className="text-[10px] uppercase tracking-widest text-white-ivory/40 hover:text-gold-warm transition-colors">Collections</a>
            <a href="#about" className="text-[10px] uppercase tracking-widest text-white-ivory/40 hover:text-gold-warm transition-colors">Philosophy</a>
            <a href="#contact" className="text-[10px] uppercase tracking-widest text-white-ivory/40 hover:text-gold-warm transition-colors">Availability</a>
            <a href="#reels" className="text-[10px] uppercase tracking-widest text-white-ivory/40 hover:text-gold-warm transition-colors">Journal</a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center lg:justify-end gap-10">
            <a
              href="https://instagram.com/himmus_photography"
              target="_blank"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-white-ivory/40 hover:text-gold-warm transition-all"
            >
              <Instagram size={16} />
              <span className="hidden sm:inline transition-all group-hover:opacity-100">Instagram</span>
            </a>
            <a
              href="#"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-white-ivory/40 hover:text-gold-warm transition-all"
            >
              <Youtube size={16} />
              <span className="hidden sm:inline transition-all group-hover:opacity-100">Showcase</span>
            </a>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-12 border-t border-white-ivory/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white-ivory/20 font-body text-[9px] uppercase tracking-[0.4em] italic leading-loose">
            © 2026 Himmus Photography. Artisans of the Sacred Lens. All rights reserved.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-white-ivory/20 hover:text-gold-warm font-body text-[9px] uppercase tracking-[0.3em] transition-colors">Privacy Collective</a>
            <a href="#" className="text-white-ivory/20 hover:text-gold-warm font-body text-[9px] uppercase tracking-[0.3em] transition-colors">Artist Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}