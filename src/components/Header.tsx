import { useState, useEffect } from 'react';
import { Search, Heart, User, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useUI } from '@/hooks/useUI';
import { scrollToSection } from '@/hooks/useLenis';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { toggleCart, toggleMegaMenu, megaMenuOpen } = useUI();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    scrollToSection(`#${id}`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-400 ${
        scrolled ? 'glass border-b border-[var(--border-subtle)]' : 'bg-transparent'
      }`}
    >
      <div className="container-shark w-full flex items-center justify-between">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleMegaMenu}
            className="w-10 h-10 flex flex-col items-center justify-center gap-[6px] group focus-shark rounded-lg"
            aria-label="Menu"
          >
            {megaMenuOpen ? (
              <X className="w-5 h-5 text-[var(--platinum)]" />
            ) : (
              <>
                <span className="w-6 h-[2px] bg-[var(--platinum)] group-hover:bg-[var(--shark-orange)] transition-colors" />
                <span className="w-6 h-[2px] bg-[var(--platinum)] group-hover:bg-[var(--shark-orange)] transition-colors" />
              </>
            )}
          </button>

          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 focus-shark"
          >
            <span className="font-accent text-sm tracking-[0.12em] text-[var(--platinum)] hidden sm:block">
              <span className="text-[var(--shark-orange)]">SHARK</span> PIÈCES AUTO
            </span>
            <span className="font-accent text-sm tracking-[0.12em] text-[var(--platinum)] sm:hidden">
              <span className="text-[var(--shark-orange)]">SHARK</span>
            </span>
            {/* Shark fin SVG icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[var(--shark-orange)]">
              <path d="M8 1L14 15H2L8 1Z" fill="currentColor" />
            </svg>
          </button>
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex flex-1 justify-center max-w-[500px] mx-4">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--silver)]" />
            <input
              type="text"
              placeholder="Rechercher une pièce, une marque..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-[rgba(20,20,20,0.6)] border border-[var(--border-subtle)] text-sm text-[var(--platinum)] placeholder:text-[var(--silver)] focus:outline-none focus:border-[var(--shark-orange)] focus:ring-2 focus:ring-[var(--border-active)] transition-all"
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
            />
            {searchOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 p-4 rounded-xl glass-card border border-[var(--border-subtle)] z-50">
                <p className="text-xs text-[var(--silver)] font-accent mb-2">SUGGESTIONS POPULAIRES</p>
                <div className="space-y-2">
                  {['Filtre à huile', 'Plaquettes de frein', 'Amortisseur', 'Batterie', 'Huile moteur'].map(item => (
                    <div key={item} className="flex items-center gap-2 p-2 rounded-lg hover:bg-[rgba(232,99,18,0.1)] cursor-pointer transition-colors">
                      <Search className="w-3 h-3 text-[var(--silver)]" />
                      <span className="text-sm text-[var(--platinum)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-2">
          <button className="md:hidden w-10 h-10 flex items-center justify-center text-[var(--platinum)] hover:text-[var(--shark-orange)] transition-colors focus-shark rounded-lg">
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={() => {}}
            className="relative w-10 h-10 flex items-center justify-center text-[var(--platinum)] hover:text-[var(--shark-orange)] transition-colors focus-shark rounded-lg"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-[var(--shark-orange)] text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => {}}
            className="w-10 h-10 flex items-center justify-center text-[var(--platinum)] hover:text-[var(--shark-orange)] transition-colors focus-shark rounded-lg"
            aria-label="Account"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            onClick={toggleCart}
            className="relative w-10 h-10 flex items-center justify-center text-[var(--platinum)] hover:text-[var(--shark-orange)] transition-colors focus-shark rounded-lg"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-[var(--shark-orange)] text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
