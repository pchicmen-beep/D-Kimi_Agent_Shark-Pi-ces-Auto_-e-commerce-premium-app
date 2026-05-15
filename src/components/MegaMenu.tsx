import { useEffect, useRef } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useUI } from '@/hooks/useUI';
import { scrollToSection } from '@/hooks/useLenis';

const categories = [
  {
    title: 'PIÈCES MOTEUR',
    items: ['Filtres à huile', 'Bougies d\'allumage', 'Courroies', 'Pompes à eau', 'Radiateurs', 'Turbo / Compresseurs'],
    count: '127 PRODUITS',
  },
  {
    title: 'PIÈCES FREINAGE & SUSPENSION',
    items: ['Plaquettes de frein', 'Disques de frein', 'Amortisseurs', 'Ressorts', 'Rotules', 'Triangle de suspension'],
    count: '186 PRODUITS',
  },
  {
    title: 'ACCESSOIRES & ENTRETIEN',
    items: ['Huiles moteur', 'Batteries', 'Éclairage', 'Essuie-glaces', 'Accessoires intérieur', 'Produits d\'entretien'],
    count: '243 PRODUITS',
  },
];

export default function MegaMenu() {
  const { megaMenuOpen, closeMegaMenu } = useUI();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (megaMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [megaMenuOpen]);

  const handleNavigate = (id: string) => {
    closeMegaMenu();
    setTimeout(() => scrollToSection(`#${id}`), 300);
  };

  if (!megaMenuOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-[var(--overlay-dark)] overflow-y-auto"
      style={{ animation: 'fadeIn 0.3s ease-out' }}
    >
      {/* Top bar */}
      <div className="container-shark flex items-center justify-between h-[72px]">
        <button onClick={() => handleNavigate('hero')} className="flex items-center gap-2">
          <span className="font-accent text-sm tracking-[0.12em] text-[var(--platinum)]">
            <span className="text-[var(--shark-orange)]">SHARK</span> PIÈCES AUTO
          </span>
        </button>
        <button
          onClick={closeMegaMenu}
          className="w-10 h-10 flex items-center justify-center text-[var(--platinum)] hover:text-[var(--shark-orange)] hover:rotate-90 transition-all focus-shark rounded-lg"
          aria-label="Fermer"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Three columns */}
      <div className="container-shark py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-[1200px] mx-auto">
          {categories.map((col, colIdx) => (
            <div
              key={col.title}
              style={{
                animation: `slideUp 0.4s ease-out ${colIdx * 0.08}s both`,
              }}
            >
              <h3 className="font-headings text-lg text-[var(--platinum)] mb-6">{col.title}</h3>
              <div className="space-y-0">
                {col.items.map(item => (
                  <button
                    key={item}
                    onClick={() => handleNavigate('products')}
                    className="group w-full text-left py-3 border-b border-[var(--border-subtle)] flex items-center justify-between hover:translate-x-2 transition-transform"
                  >
                    <span className="text-[var(--silver)] group-hover:text-[var(--shark-orange)] transition-colors text-sm">
                      {item}
                    </span>
                  </button>
                ))}
              </div>
              <p className="font-mono text-[11px] text-[var(--silver)] mt-4 opacity-60">{col.count}</p>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => handleNavigate('categories')}
            className="flex items-center gap-2 font-accent text-sm text-[var(--shark-orange)] hover:gap-4 transition-all"
          >
            TOUTES LES CATÉGORIES
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Shark watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="var(--silver)">
          <path d="M50 10 L90 90 L50 70 L10 90 Z" />
        </svg>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
