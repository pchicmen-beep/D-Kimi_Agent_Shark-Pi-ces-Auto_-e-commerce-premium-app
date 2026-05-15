import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  { src: '/images/parallax-car-foreground.jpg', className: 'parallax-car-fg', zIndex: 5, size: '65vw' },
  { src: '/images/parallax-car-mid-left.jpg', className: 'parallax-car-mid-left', zIndex: 4, size: '42vw' },
  { src: '/images/parallax-car-mid-right.jpg', className: 'parallax-car-mid-right', zIndex: 3, size: '42vw' },
  { src: '/images/parallax-texture-orange.jpg', className: 'parallax-texture-orange', zIndex: 2, size: '38vw' },
  { src: '/images/parallax-texture-asphalt.jpg', className: 'parallax-texture-asphalt', zIndex: 1, size: '45vw' },
];

export default function StickyParallaxSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      tl.to('.parallax-car-fg', { yPercent: -40, scale: 0.95, duration: 1 }, 0);
      tl.to('.parallax-car-mid-left', { yPercent: -70, rotationZ: -6, scale: 0.9, duration: 1 }, 0);
      tl.to('.parallax-car-mid-right', { yPercent: -60, rotationZ: 5, scale: 0.9, duration: 1 }, 0);
      tl.to('.parallax-texture-orange', { yPercent: 10, rotationZ: -4, scale: 0.85, duration: 1 }, 0);
      tl.to('.parallax-texture-asphalt', { yPercent: -5, rotationZ: 5, scale: 0.85, duration: 1 }, 0);

      // Quote fade in
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 0.8, y: 0,
            scrollTrigger: {
              trigger: section,
              start: '30% top',
              end: '60% top',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative" style={{ height: '400vh' }}>
      <div className="sticky top-0 h-[100dvh] flex items-center justify-center overflow-hidden bg-[var(--obsidian)]">
        {/* Images */}
        {images.map((img) => (
          <img
            key={img.className}
            src={img.src}
            alt=""
            className={`${img.className} absolute will-change-transform`}
            style={{
              width: img.size,
              zIndex: img.zIndex,
              filter: 'brightness(0.9) contrast(1.1)',
            }}
            loading="lazy"
          />
        ))}

        {/* Overlay label */}
        <div className="absolute top-8 left-8 z-10">
          <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)]">
            NOTRE UNIVERS
          </p>
        </div>

        {/* Quote */}
        <p
          ref={quoteRef}
          className="absolute bottom-12 right-8 z-10 font-display text-[clamp(1.5rem,3vw,2.5rem)] text-[var(--platinum)] max-w-[400px] text-right opacity-0"
        >
          La passion de l'automobile, dans chaque pièce.
        </p>
      </div>
    </div>
  );
}
