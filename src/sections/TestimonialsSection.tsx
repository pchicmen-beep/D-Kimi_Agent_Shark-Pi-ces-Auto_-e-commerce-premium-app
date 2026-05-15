import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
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

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-[var(--gunmetal)]">
      <div className="container-shark">
        <div ref={headerRef} className="text-center">
          <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)] mb-4">
            AVIS CLIENTS
          </p>
          <h2 className="font-headings text-[clamp(1.75rem,4vw,3rem)] text-[var(--platinum)]">
            CE QUE NOS CLIENTS DISENT
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {testimonials.map(t => (
            <div
              key={t.id}
              className="relative bg-[var(--obsidian)] rounded-r-xl rounded-l-none p-8 border-l-[3px] border-[var(--shark-orange)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-300"
            >
              <Quote className="w-12 h-12 text-[var(--shark-orange)] opacity-30 absolute top-6 left-6" />
              <p className="text-[var(--platinum)] text-base leading-relaxed mt-10 italic relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-headings text-sm text-[var(--platinum)]">{t.name}</p>
                    <p className="font-mono text-[11px] text-[var(--silver)]">{t.role}</p>
                  </div>
                </div>
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating
                          ? 'text-[var(--burnished-copper)] fill-[var(--burnished-copper)]'
                          : 'text-[var(--charcoal)]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
