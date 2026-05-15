import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.5,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-16 px-6 border-t border-b border-[var(--border-subtle)] bg-[var(--gunmetal)] overflow-hidden"
    >
      {/* Pulsing glow */}
      <div
        className="absolute top-1/2 left-[30%] -translate-y-1/2 w-[600px] h-[400px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(232,99,18,0.08), transparent 60%)' }}
      />

      <div className="container-shark relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="font-headings text-2xl text-[var(--platinum)]">
            -10% SUR VOTRE PREMIÈRE COMMANDE
          </h2>
          <p className="text-[var(--silver)] mt-2 max-w-[480px]">
            Inscrivez-vous à notre newsletter et recevez un code promo exclusif, plus nos meilleures offres chaque semaine.
          </p>
        </div>

        {submitted ? (
          <p className="text-[var(--shark-orange)] font-accent text-sm">
            ✓ CODE ENVOYÉ ! Vérifiez votre boîte mail.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Votre adresse email"
              className="w-full sm:w-[280px] h-12 px-4 rounded-lg bg-[var(--obsidian)] border border-[var(--border-subtle)] text-[var(--platinum)] placeholder:text-[var(--silver)] focus:outline-none focus:border-[var(--shark-orange)] transition-colors"
              required
            />
            <button
              type="submit"
              className="h-12 px-6 bg-[var(--shark-orange)] text-white rounded-lg font-accent text-sm hover:bg-[var(--shark-orange-dark)] transition-colors focus-shark whitespace-nowrap"
            >
              S'INSCRIRE
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
