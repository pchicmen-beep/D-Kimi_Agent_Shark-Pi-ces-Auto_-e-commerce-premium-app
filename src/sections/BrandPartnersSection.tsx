import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const brands = [
  { name: 'Total', image: '/images/brand-total.jpg' },
  { name: 'Castrol', image: '/images/brand-castrol.jpg' },
  { name: 'Bosch', image: '/images/brand-bosch.jpg' },
  { name: 'Michelin', image: '/images/brand-michelin.jpg' },
  { name: 'Valeo', image: '/images/brand-valeo.jpg' },
  { name: 'Motul', image: '/images/brand-motul.jpg' },
  { name: 'Continental', image: '/images/brand-continental.jpg' },
  { name: 'Shell', image: '/images/brand-shell.jpg' },
  { name: 'Elf', image: '/images/brand-elf.jpg' },
];

function MarqueeRow({ reverse }: { reverse?: boolean }) {
  const items = [...brands, ...brands, ...brands];
  return (
    <div className="flex overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
      <div
        className={`flex gap-16 items-center ${reverse ? '' : 'animate-marquee'}`}
        style={reverse ? { animation: 'marquee 30s linear infinite reverse' } : {}}
      >
        {items.map((brand, i) => (
          <div
            key={`${brand.name}-${i}`}
            className="flex-shrink-0 h-10 w-auto grayscale hover:grayscale-0 brightness-[0.7] hover:brightness-100 transition-all duration-300 cursor-pointer"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="h-full w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrandPartnersSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1, duration: 0.5,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 bg-[var(--obsidian)] border-t border-[var(--border-subtle)]">
      <div className="text-center mb-8">
        <p className="font-accent text-xs text-[var(--silver)] tracking-[0.15em]">
          NOS MARQUES PARTENAIRES
        </p>
      </div>
      <div className="space-y-6">
        <MarqueeRow />
      </div>
    </section>
  );
}
