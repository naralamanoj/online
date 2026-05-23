'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Unrivaled Sound Quality',
    subtitle: 'AeroSound Pro Noise-Cancelling Headphones',
    description: 'Elevate your listening experience with intelligent noise cancellation, up to 40 hours of runtime, and spatial audio capability.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&auto=format&fit=crop&q=80',
    link: '/products/aerosound-pro-noise-cancelling-headphones',
    cta: 'Shop Now'
  },
  {
    id: 2,
    title: 'The Smart Health Revolution',
    subtitle: 'Vortex Quantum Smartwatch',
    description: 'Track biometrics, monitor sleep cycles, and log workouts with our next-generation AMOLED sports smartwatch.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&auto=format&fit=crop&q=80',
    link: '/products/vortex-quantum-smartwatch',
    cta: 'Discover More'
  }
];

export function BannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[320px] md:h-[480px] bg-slate-950 overflow-hidden rounded-3xl group shadow-sm">
      
      {/* Slides wrapper */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-1" />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            
            {/* Slide Content */}
            <div className="relative h-full max-w-xl flex flex-col justify-center px-6 md:px-12 z-2 text-white">
              <span className="text-brand font-bold text-xs uppercase tracking-widest mb-2 animate-slide-up">
                {slide.subtitle}
              </span>
              <h2 className="font-display font-extrabold text-2xl md:text-5xl leading-tight tracking-tight mb-4 animate-slide-up">
                {slide.title}
              </h2>
              <p className="text-xs md:text-sm text-slate-300 mb-6 leading-relaxed hidden sm:block animate-slide-up">
                {slide.description}
              </p>
              <div>
                <Link
                  href={slide.link}
                  className="inline-flex h-10 md:h-12 items-center justify-center rounded-full bg-brand hover:bg-brand/90 px-6 md:px-8 text-xs md:text-sm font-semibold text-brand-foreground shadow-lg hover:shadow-xl active:scale-98 transition-all duration-200"
                >
                  {slide.cta}
                </Link>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Control Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-y-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
              index === currentSlide ? 'w-6 bg-brand' : 'w-2 bg-white/40'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
}

export default BannerCarousel;
