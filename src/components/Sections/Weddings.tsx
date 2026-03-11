"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const weddingStories = [
  {
    id: "01",
    name: "Aditi & Rahul",
    location: "The Grand Palace, Udaipur",
    image: "/wedding_1.png",
    gridClass: "col-span-12 lg:col-span-7",
    aspectRatio: "aspect-[16/10]",
  },
  {
    id: "02",
    name: "Meghna Reddy",
    location: "Tirupati, Andhra Pradesh",
    image: "/wedding_2.png",
    gridClass: "col-span-12 lg:col-span-5",
    aspectRatio: "aspect-[4/5]",
  },
  {
    id: "03",
    name: "Sanjana & Vikram",
    location: "Heritage Resort, Bangalore",
    image: "/wedding_3.png",
    gridClass: "col-span-12 lg:col-span-4",
    aspectRatio: "aspect-[4/5]",
  },
  {
    id: "04",
    name: "Royal Celebration",
    location: "Suryalanka Sands",
    image: "/wedding_4.png",
    gridClass: "col-span-12 lg:col-span-8",
    aspectRatio: "aspect-[16/9]",
  },
];

export default function Weddings() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll(".wedding-card");
    if (cards) {
      gsap.from(cards, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });
    }
  }, []);

  return (
    <section id="weddings" className="py-32 px-6 md:px-12 bg-black-deep">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-gold-warm font-body uppercase tracking-[0.3em] text-xs mb-4 block">
              Cinematic Experiences
            </span>
            <h2 className="text-5xl md:text-7xl font-display text-white-ivory leading-tight">
              Wedding <i className="font-light">Stories</i>
            </h2>
          </div>
          <p className="text-white-ivory/50 font-body max-w-xs text-sm uppercase tracking-widest leading-relaxed">
            Every ritual had a feeling, every celebration had a rhythm. This isn&apos;t just music, it&apos;s their entire love story.
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-12 gap-6 md:gap-10">
          {weddingStories.map((story) => (
            <div
              key={story.id}
              className={`wedding-card group relative overflow-hidden bg-zinc-900 ${story.gridClass} ${story.aspectRatio}`}
            >
              <Image
                src={story.image}
                alt={story.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-deep to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute top-6 right-8">
                <span className="text-4xl font-display text-gold-warm/30 group-hover:text-gold-warm transition-colors duration-500">
                  {story.id}
                </span>
              </div>

              <div className="absolute bottom-10 left-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-3xl font-display text-white-ivory mb-2">{story.name}</h3>
                <p className="text-gold-warm font-body text-xs uppercase tracking-widest">{story.location}</p>
              </div>

              <div className="absolute bottom-10 right-10 w-12 h-12 rounded-full border border-white-ivory/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                <span className="text-white-ivory text-xl font-light">+</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
