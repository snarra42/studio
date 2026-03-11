"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Instagram, Menu as MenuIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

const navLinks = [
  { name: "Story", href: "#hero", image: "/hero_bg.png" },
  { name: "Artist", href: "#about", image: "/about_portrait.png" },
  { name: "Collection", href: "#gallery", image: "/wedding_1.png" },
  { name: "Investment", href: "#packages", image: "/theme_1.png" },
  { name: "Themes", href: "#themes", image: "/theme_3.png" },
  { name: "Reels", href: "#reels", image: "/wedding_2.png" },
  { name: "Inquiry", href: "#contact", image: "/hero_bg.png" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);
  const magneticRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);

    // Magnetic trigger effect
    const btn = magneticRef.current;
    if (btn) {
      const handleMove = (e: MouseEvent) => {
        const { left, top, width, height } = btn.getBoundingClientRect();
        const x = (e.clientX - left - width / 2) * 0.4;
        const y = (e.clientY - top - height / 2) * 0.4;
        gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
      };
      const handleLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      };
      btn.addEventListener("mousemove", handleMove);
      btn.addEventListener("mouseleave", handleLeave);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Magnetic Link Logic for Menu
  useEffect(() => {
    if (mobileMenuOpen) {
      linkRefs.current.forEach((ref) => {
        if (!ref) return;
        const handleMove = (e: MouseEvent) => {
            const { left, top, width, height } = ref.getBoundingClientRect();
            const x = (e.clientX - left - width / 2) * 0.2;
            const y = (e.clientY - top - height / 2) * 0.2;
            gsap.to(ref, { x, y, duration: 0.4, ease: "power2.out" });
        };
        const handleLeave = () => {
            gsap.to(ref, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        };
        ref.addEventListener("mousemove", handleMove);
        ref.addEventListener("mouseleave", handleLeave);
      });
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Floating Abstract Trigger */}
      <div className="fixed top-8 right-8 z-[9000] flex items-center gap-6">
        <Link 
          href="/" 
          className="text-white-ivory/50 font-display text-sm tracking-[0.2em] transition-opacity hover:opacity-100 hidden md:block"
        >
          HIMMUS
        </Link>
        <button
          ref={magneticRef}
          onClick={() => setMobileMenuOpen(true)}
          className={`group flex items-center gap-4 px-6 py-4 rounded-full border border-gold-warm/20 backdrop-blur-xl transition-all duration-500 ${
            isScrolled ? "bg-black-deep/80 scale-90" : "bg-white-ivory/5"
          }`}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-white-ivory font-body font-bold hidden md:block">
            {mobileMenuOpen ? "Close" : "Menu"}
          </span>
          <div className="flex flex-col gap-1.5 overflow-hidden">
            <span className="w-6 h-[1px] bg-gold-warm transition-transform group-hover:translate-x-1" />
            <span className="w-4 h-[1px] bg-gold-warm transition-transform group-hover:translate-x-2" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 0, 100% 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[9999] bg-black-deep flex flex-col justify-center px-12 md:px-32 overflow-hidden"
          >
            {/* Image Peek Layer */}
            <div className="absolute inset-0 z-0 opacity-20 transition-opacity duration-1000">
               <AnimatePresence mode="wait">
                 {hoveredLink !== null && (
                   <motion.div
                    key={hoveredLink}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 0.15, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                   >
                     <Image
                        src={navLinks[hoveredLink].image}
                        alt="peek"
                        fill
                        className="object-cover grayscale"
                     />
                   </motion.div>
                 )}
               </AnimatePresence>
               <div className="absolute inset-0 bg-gradient-to-b from-black-deep via-transparent to-black-deep" />
            </div>

            <div className="absolute top-12 left-12 md:left-32 z-10">
              <span className="text-gold-warm font-display text-2xl tracking-tighter uppercase">Himmus</span>
            </div>

            <nav className="flex flex-col space-y-2 md:space-y-4 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    ref={(el) => { linkRefs.current[i] = el; }}
                    onClick={() => setMobileMenuOpen(false)}
                    onMouseEnter={() => setHoveredLink(i)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`group relative inline-block text-5xl md:text-[7vw] font-display leading-[1.1] uppercase transition-colors duration-500 ${
                        hoveredLink === i ? "text-gold-warm" : "text-white-ivory"
                    } ${hoveredLink !== null && hoveredLink !== i ? "opacity-20 translate-x-4" : "opacity-100"}`}
                  >
                    <span className="italic font-light text-[0.3em] font-body absolute -left-12 top-1/2 -translate-y-1/2 text-gold-warm opacity-0 group-hover:opacity-60 transition-opacity tracking-widest">
                      0{i + 1}
                    </span>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="absolute bottom-16 left-12 md:left-32 right-12 md:right-32 flex flex-col md:flex-row justify-between items-end gap-8 z-10">
              <div className="max-w-xs">
                <p className="text-white-ivory/20 font-body text-[9px] leading-relaxed uppercase tracking-[0.4em] italic">
                  A modern approach to an age old tradition. Capturing the essence of your legacy for 15+ years.
                </p>
              </div>
              <div className="flex flex-col items-end gap-4">
                <span className="text-gold-warm font-body text-[9px] uppercase tracking-[0.5em] opacity-40">Follow the artist</span>
                <a href="https://instagram.com/himmus_photography" className="flex items-center gap-4 text-white-ivory hover:text-gold-warm transition-all group">
                  <span className="font-display text-xl md:text-3xl italic">@himmus_photography</span>
                  <div className="w-10 h-10 rounded-full border border-white-ivory/10 flex items-center justify-center group-hover:border-gold-warm transition-colors">
                    <Instagram size={18} />
                  </div>
                </a>
              </div>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-12 right-12 text-gold-warm border border-gold-warm/20 p-4 rounded-full hover:bg-gold-warm/10 transition-colors z-[10000]"
            >
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
