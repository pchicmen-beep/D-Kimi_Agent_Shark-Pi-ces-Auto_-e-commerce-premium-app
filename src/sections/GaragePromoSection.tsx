import { useEffect, useRef } from 'react';
import { Wrench } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GaragePromoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -10 },
          {
            yPercent: 10,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out',
            scrollTrigger: { trigger: cardRef.current, start: 'top 70%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[500px] overflow-hidden flex items-center justify-center">
      {/* Background Image with parallax */}
      <div ref={bgRef} className="absolute inset-0 z-0" style={{ height: '120%', top: '-10%' }}>
        <img
          src="/images/garage-interior.jpg"
          alt="Garage partenaire"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[1] bg-[rgba(10,10,10,0.75)]" />

      {/* Glassmorphism Card */}
      <div
        ref={cardRef}
        className="relative z-[2] glass-card rounded-xl p-14 max-w-[640px] mx-6 text-center border border-[var(--border-subtle)]"
      >
        <Wrench className="w-12 h-12 text-[var(--shark-orange)] mx-auto" />
        <h2 className="font-headings text-2xl text-[var(--platinum)] mt-6">
          GARAGE PARTENAIRE
        </h2>
        <p className="text-[var(--silver)] mt-4 leading-relaxed">
          Besoin d'aide pour l'installation ? Notre garage partenaire à Casablanca vous propose des tarifs préférentiels sur le montage de vos pièces. Réservation en ligne.
        </p>
        <button className="mt-8 px-8 py-3.5 bg-[var(--shark-orange)] text-white rounded-lg font-accent text-sm tracking-wider hover:bg-[var(--shark-orange-dark)] hover:shadow-[0_0_20px_rgba(232,99,18,0.3)] transition-all focus-shark">
          PRENDRE RENDEZ-VOUS
        </button>
      </div>
    </section>
  );
}
