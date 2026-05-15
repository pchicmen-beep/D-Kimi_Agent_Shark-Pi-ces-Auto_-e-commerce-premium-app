import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BlogSection() {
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
          { y: 20, opacity: 0 },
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
        <div ref={headerRef} className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)] mb-2">
              CONSEILS AUTO
            </p>
            <h2 className="font-headings text-[clamp(1.5rem,3.5vw,2.5rem)] text-[var(--platinum)]">
              NOS DERNIERS ARTICLES
            </h2>
          </div>
          <button className="flex items-center gap-2 font-accent text-xs text-[var(--silver)] hover:text-[var(--shark-orange)] transition-colors">
            TOUT VOIR
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {blogPosts.map(post => (
            <article
              key={post.id}
              className="group bg-[var(--gunmetal)] rounded-xl border border-[var(--border-subtle)] overflow-hidden hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--shark-orange)]">
                  {post.category}
                </p>
                <h3 className="font-headings text-lg text-[var(--platinum)] mt-2 group-hover:text-[var(--shark-orange)] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-[var(--silver)] mt-2 line-clamp-2">
                  {post.excerpt}
                </p>
                <button className="flex items-center gap-2 font-accent text-xs text-[var(--shark-orange)] mt-4 hover:underline">
                  LIRE LA SUITE
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
