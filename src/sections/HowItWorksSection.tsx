import { useEffect, useRef } from 'react';
import { Search, ShoppingCart, Truck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: 1,
    icon: Search,
    title: 'TROUVEZ VOTRE PIÈCE',
    description: "Utilisez notre recherche par immatriculation ou parcourez nos catégories. Notre système vérifie la compatibilité automatiquement.",
  },
  {
    number: 2,
    icon: ShoppingCart,
    title: 'AJOUTEZ AU PANIER',
    description: 'Sélectionnez vos pièces, choisissez la quantité, et profitez de nos promotions exclusives. Paiement sécurisé CB ou à la livraison.',
  },
  {
    number: 3,
    icon: Truck,
    title: 'RECEVEZ CHEZ VOUS',
    description: 'Livraison express en 24-48h dans tout le Maroc. Suivez votre colis en temps réel jusqu\'à votre porte.',
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 80%', once: true },
          }
        );
      }

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1, duration: 0.8, ease: 'power2.out', transformOrigin: 'left',
            scrollTrigger: { trigger: lineRef.current, start: 'top 70%', once: true },
          }
        );
      }

      if (stepsRef.current) {
        const numbers = stepsRef.current.querySelectorAll('.step-number');
        const contents = stepsRef.current.querySelectorAll('.step-content');

        gsap.fromTo(
          numbers,
          { scale: 0 },
          {
            scale: 1, duration: 0.4, stagger: 0.2, ease: 'back.out(1.7)',
            scrollTrigger: { trigger: stepsRef.current, start: 'top 70%', once: true },
          }
        );

        gsap.fromTo(
          contents,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.3, stagger: 0.2, delay: 0.2, ease: 'power2.out',
            scrollTrigger: { trigger: stepsRef.current, start: 'top 70%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-[var(--obsidian)]">
      <div className="container-shark">
        <div ref={headerRef} className="text-center">
          <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)] mb-4">
            COMMENT ÇA MARCHE
          </p>
          <h2 className="font-headings text-[clamp(1.75rem,4vw,3rem)] text-[var(--platinum)]">
            COMMANDER EN 3 ÉTAPES
          </h2>
        </div>

        <div ref={stepsRef} className="relative mt-14">
          {/* Connecting line - horizontal on desktop */}
          <div
            ref={lineRef}
            className="hidden md:block absolute top-7 left-[16.66%] right-[16.66%] h-0 border-t-2 border-dashed border-[rgba(232,99,18,0.3)] z-0"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map(step => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="text-center relative">
                  <div className="step-number inline-flex items-center justify-center w-14 h-14 rounded-full bg-[var(--shark-orange)] text-white font-headings text-xl relative z-10">
                    {step.number}
                  </div>
                  <div className="step-content mt-6">
                    <Icon className="w-10 h-10 text-[var(--shark-orange)] mx-auto" />
                    <h3 className="font-headings text-lg text-[var(--platinum)] mt-4">{step.title}</h3>
                    <p className="text-sm text-[var(--silver)] mt-2 max-w-[320px] mx-auto leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
