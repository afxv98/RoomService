'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image - Brown Curtain */}
      <div className="absolute inset-0">
        <Image
          src="/hero_roomservice.jpg"
          alt="Luxury hotel room service"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-darker/70 via-charcoal-darker/60 to-charcoal-darker/80" />
      </div>

      {/* Content - Centered */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-6 py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Micro Label */}
          <div
            className={`font-mono text-xs uppercase tracking-[0.12em] text-copper mb-8 transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            AI-Powered Room Service
          </div>

          {/* Headline */}
          <h1
            className={`font-sora font-bold text-white leading-[1.05] tracking-tight mb-8 transition-all duration-700 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(40px, 5vw, 80px)' }}
          >
            Every Order.{' '}
            <span className="text-copper">Every Dollar.</span>
          </h1>

          {/* Subheadline */}
          <p
            className={`text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-10 font-light transition-all duration-700 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Turn room service calls into confirmed orders—instantly, accurately,
            without adding staff.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href="https://calendly.com/ahmed-roomserviceai/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-copper text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:bg-copper-dark hover:shadow-copper hover:scale-[1.02] inline-flex items-center gap-2"
            >
              Book a Demo
              <ArrowRight size={18} />
            </a>
            <a
              href="tel:+17372102720"
              className="border-2 border-white text-white hover:bg-white hover:text-charcoal-darker px-8 py-4 rounded-lg font-semibold transition-all duration-300 inline-flex items-center gap-2"
            >
              <Phone size={18} />
              Call: (737) 210-2720
            </a>
          </div>

          {/* Proof line */}
          <p
            className={`mt-12 text-white/70 text-sm transition-all duration-700 delay-600 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Trusted by Leading Hotels
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-2 bg-copper rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
