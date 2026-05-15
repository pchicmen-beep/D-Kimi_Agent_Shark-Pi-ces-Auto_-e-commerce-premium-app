import { useEffect, useRef } from 'react';
import { Cog, CircleDot, Wrench, Lightbulb, Zap, Filter, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { categories } from '@/data/categories';
import { scrollToSection } from '@/hooks/useLenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  Cog, CircleDot, Wrench, Lightbulb, Zap, Filter, Shield, Sparkles,
};

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: headingRef.current, start: 'top 80%', once: true },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="categories"
      className="section-padding bg-[var(--obsidian)]"
    >
      <div className="container-shark">
        {/* Header */}
        <div ref={headingRef} className="text-center">
          <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)] mb-4">
            NOTRE CATALOGUE
          </p>
          <h2 className="font-headings text-[clamp(1.75rem,4vw,3rem)] text-[var(--platinum)]">
            TOUTES LES PIÈCES POUR VOTRE VÉHICULE
          </h2>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {categories.map(cat => {
            const Icon = iconMap[cat.icon] || Cog;
            return (
              <button
                key={cat.id}
                onClick={() => scrollToSection('#products')}
                className="group text-left p-8 rounded-xl bg-[var(--gunmetal)] border border-[var(--border-subtle)] hover:-translate-y-1.5 hover:border-[var(--border-active)] hover:shadow-[0_12px_40px_rgba(232,99,18,0.1)] transition-all duration-300 focus-shark"
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center bg-[rgba(232,99,18,0.1)] group-hover:bg-[var(--shark-orange)] transition-colors duration-300">
                  <Icon className="w-7 h-7 text-[var(--shark-orange)] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-headings text-base text-[var(--platinum)] mt-4">{cat.name}</h3>
                <p className="font-mono text-xs text-[var(--silver)] mt-1 opacity-60">
                  {cat.count.toLocaleString()} PRODUITS
                </p>
                <ArrowRight className="w-4 h-4 text-[var(--silver)] mt-4 group-hover:translate-x-1 transition-transform" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
