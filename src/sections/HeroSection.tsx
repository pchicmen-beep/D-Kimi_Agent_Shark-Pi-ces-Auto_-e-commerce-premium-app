import { useEffect, useRef } from 'react';
import { ChevronDown, Truck, Shield, CreditCard, MapPin } from 'lucide-react';
import { scrollToSection } from '@/hooks/useLenis';
import gsap from 'gsap';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background zoom-out
      gsap.fromTo(
        '.hero-bg',
        { scale: 1.05 },
        { scale: 1, duration: 8, ease: 'power2.out' }
      );

      // Title animation
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' }
        );
      }

      // Subtitle
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, delay: 0.8, ease: 'power2.out' }
        );
      }

      // CTAs
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current.children,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 1.1, ease: 'power2.out' }
        );
      }

      // Trust bar
      if (trustRef.current) {
        gsap.fromTo(
          trustRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, delay: 1.5, ease: 'power2.out' }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="hero-bg absolute inset-0 z-0">
        <img
          src="/images/hero-background.jpg"
          alt="Voiture de sport"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.95) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] text-center px-6 max-w-[900px] mx-auto">
        <h1
          ref={titleRef}
          className="font-display text-[clamp(3.5rem,8vw,7rem)] text-[var(--platinum)]"
          style={{ textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}
        >
          VOS PIÈCES AUTO
          <br />
          AU MEILLEUR PRIX
        </h1>

        <p
          ref={subtitleRef}
          className="text-[var(--silver)] text-[clamp(0.9375rem,1.1vw,1.0625rem)] max-w-[560px] mx-auto mt-6 leading-relaxed"
        >
          Plus de <strong className="text-[var(--platinum)]">15 000 pièces et accessoires</strong>.{' '}
          Livraison rapide dans tout le Maroc. Qualité garantie.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            onClick={() => scrollToSection('#products')}
            className="px-8 py-3.5 bg-[var(--shark-orange)] text-white rounded-lg font-accent text-sm tracking-wider hover:bg-[var(--shark-orange-dark)] hover:shadow-[0_0_20px_rgba(232,99,18,0.3)] transition-all focus-shark"
          >
            EXPLORER LE CATALOGUE
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="px-8 py-3.5 bg-transparent text-[var(--platinum)] border border-[var(--border-subtle)] rounded-lg font-accent text-sm tracking-wider hover:border-[var(--shark-orange)] hover:text-[var(--shark-orange)] transition-all focus-shark"
          >
            NOUS CONTACTER
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <ChevronDown className="w-5 h-5 text-[var(--platinum)] animate-bounce-chevron" />
          <span className="font-mono text-[10px] text-[var(--silver)] tracking-[0.15em]">DÉCOUVRIR</span>
        </div>
      </div>

      {/* Trust Bar */}
      <div
        ref={trustRef}
        className="absolute bottom-0 left-0 right-0 h-16 flex items-center justify-center border-t border-[var(--border-subtle)]"
        style={{ background: 'rgba(10,10,10,0.6)', backdropFilter: 'blur(8px)' }}
      >
        <div className="container-shark flex items-center justify-center gap-8 md:gap-12 flex-wrap">
          {[
            { icon: Truck, text: 'LIVRAISON RAPIDE' },
            { icon: Shield, text: 'PIÈCES GARANTIES' },
            { icon: CreditCard, text: 'PAIEMENT SÉCURISÉ' },
            { icon: MapPin, text: 'PARTOUT AU MAROC' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="w-5 h-5 text-[var(--shark-orange)]" />
              <span className="font-accent text-[11px] md:text-xs text-[var(--silver)] tracking-wider">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
