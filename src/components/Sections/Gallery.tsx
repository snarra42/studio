"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const categories = ["All", "Weddings", "Maternity", "Newborn", "Portraits"];

const galleryItems = [
  { id: 1, category: "Weddings", image: "/wedding_1.png", title: "Royal Union" },
  { id: 2, category: "Maternity", image: "/maternity_1.png", title: "Eternal Bloom" },
  { id: 3, category: "Newborn", image: "/newborn_1.png", title: "First Breath" },
  { id: 4, category: "Weddings", image: "/wedding_2.png", title: "The Bride" },
  { id: 5, category: "Portraits", image: "/portrait_1.png", title: "Gold & Ivory" },
  { id: 6, category: "Maternity", image: "/maternity_2.png", title: "New Life" },
  { id: 7, category: "Newborn", image: "/newborn_2.png", title: "Sweet Slumber" },
  { id: 8, category: "Portraits", image: "/portrait_2.png", title: "Visionary" },
  { id: 9, category: "Weddings", image: "/wedding_3.png", title: "Intimacy" },
  { id: 10, category: "Weddings", image: "/wedding_4.png", title: "Grandeur" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-32 px-6 md:px-12 bg-black-deep">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold-warm font-body uppercase tracking-[0.3em] text-xs mb-4 block">
            The Collection
          </span>
          <h2 className="text-5xl md:text-7xl font-display text-white-ivory mb-12">
            Fine Art <i className="font-light">Gallery</i>
          </h2>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-body uppercase tracking-[0.2em] text-[10px] md:text-xs py-2 px-4 border transition-all duration-300 ${
                  activeCategory === cat 
                    ? "border-gold-warm text-gold-warm bg-gold-warm/5" 
                    : "border-white-ivory/10 text-white-ivory/40 hover:border-white-ivory/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="relative group cursor-pointer overflow-hidden break-inside-avoid"
                onClick={() => setSelectedImage(item.image)}
              >
                <div className="relative">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={1000}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black-deep/0 group-hover:bg-black-deep/60 transition-colors duration-500 flex flex-col items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center px-4">
                      <span className="text-gold-warm text-2xl font-light mb-2 block">+</span>
                      <h3 className="text-white-ivory font-display text-xl">{item.title}</h3>
                      <p className="text-gold-warm/60 font-body text-[10px] uppercase tracking-widest mt-1">
                        {item.category}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black-deep/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white-ivory hover:text-gold-warm transition-colors">
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative w-full h-full max-w-5xl max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Selected"
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
