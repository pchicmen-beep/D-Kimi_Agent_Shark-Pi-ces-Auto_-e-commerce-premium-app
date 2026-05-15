import { useEffect, useRef } from 'react';
import { Truck, ShieldCheck, Tag, Headset } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Truck,
    title: 'LIVRAISON EXPRESS',
    description: 'Livraison en 24-48h dans tout le Maroc. Suivi en temps réel de votre commande.',
  },
  {
    icon: ShieldCheck,
    title: 'PIÈCES CERTIFIÉES',
    description: 'Toutes nos pièces sont certifiées OEM ou équivalentes. Garantie constructeur.',
  },
  {
    icon: Tag,
    title: 'MEILLEURS PRIX',
    description: "Jusqu'à 40% moins cher que les concessions. Prix transparents, sans surprises.",
  },
  {
    icon: Headset,
    title: 'CONSEILS EXPERTS',
    description: 'Notre équipe de mécaniciens vous guide gratuitement pour trouver la bonne pièce.',
  },
];

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      // Animated divider
      gsap.fromTo(
        '.divider-animated',
        { scaleX: 0 },
        {
          scaleX: 1, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 80%', once: true },
        }
      );

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-[var(--obsidian)]">
      <div className="container-shark">
        {/* Header */}
        <div ref={headerRef} className="text-center">
          <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)] mb-4">
            POURQUOI NOUS CHOISIR
          </p>
          <h2 className="font-headings text-[clamp(1.75rem,4vw,3rem)] text-[var(--platinum)]">
            L'EXPERTISE AUTO À VOTRE SERVICE
          </h2>
          <div className="divider-animated w-20 h-0.5 mx-auto mt-6 origin-center" style={{ background: 'linear-gradient(135deg, var(--shark-orange), var(--burnished-copper))' }} />
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="text-center p-10 sm:p-8 rounded-xl bg-[var(--gunmetal)] border border-[var(--border-subtle)] hover:-translate-y-1 hover:border-[var(--border-active)] hover:shadow-[0_8px_32px_rgba(232,99,18,0.06)] transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border border-[rgba(232,99,18,0.2)]" style={{ background: 'linear-gradient(135deg, rgba(232,99,18,0.15), rgba(245,166,35,0.1))' }}>
                <Icon className="w-7 h-7 text-[var(--shark-orange)]" />
              </div>
              <h3 className="font-headings text-lg text-[var(--platinum)] mt-6">{title}</h3>
              <p className="text-sm text-[var(--silver)] mt-3 max-w-[280px] mx-auto leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
