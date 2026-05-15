import { useEffect, useRef, useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { products, getDiscountPercent } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const { toggleWishlist, isWished } = useWishlist();
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());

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
            y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem(product);
    setAddedIds(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < Math.floor(rating)
            ? 'text-[var(--burnished-copper)] fill-[var(--burnished-copper)]'
            : i < rating
            ? 'text-[var(--burnished-copper)] fill-[var(--burnished-copper)] opacity-50'
            : 'text-[var(--charcoal)]'
        }`}
      />
    ));
  };

  return (
    <section
      ref={sectionRef}
      id="products"
      className="section-padding bg-[var(--gunmetal)]"
    >
      <div className="container-shark">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <p className="font-accent text-xs tracking-[0.15em] text-[var(--shark-orange)] mb-2">
              MEILLEURES VENTES
            </p>
            <h2 className="font-headings text-[clamp(1.5rem,3.5vw,2.5rem)] text-[var(--platinum)]">
              PIÈCES LES PLUS POPULAIRES
            </h2>
          </div>
          <button className="flex items-center gap-2 font-accent text-xs text-[var(--silver)] hover:text-[var(--shark-orange)] transition-colors">
            VOIR TOUT
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >
          {products.map(product => {
            const discount = getDiscountPercent(product);
            const wished = isWished(product.id);
            const added = addedIds.has(product.id);

            return (
              <div
                key={product.id}
                className="group bg-[var(--obsidian)] rounded-xl border border-[var(--border-subtle)] overflow-hidden hover:-translate-y-1 hover:border-[var(--border-active)] transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400"
                    loading="lazy"
                  />

                  {/* Badge */}
                  {product.badge === 'promo' && discount > 0 && (
                    <span className="absolute top-3 left-3 font-mono text-[11px] bg-[var(--shark-orange)] text-white px-2.5 py-1 rounded-br-lg">
                      -{discount}%
                    </span>
                  )}

                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-[rgba(10,10,10,0.6)] backdrop-blur-sm focus-shark"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        wished ? 'text-[var(--shark-orange)] fill-[var(--shark-orange)]' : 'text-[var(--silver)]'
                      }`}
                    />
                  </button>

                  {/* Quick actions */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 flex gap-2">
                    <button className="flex-1 h-9 bg-[rgba(10,10,10,0.8)] backdrop-blur-sm text-[var(--platinum)] rounded-lg font-accent text-[11px] hover:bg-[var(--shark-orange)] hover:text-white transition-colors focus-shark flex items-center justify-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">APERÇU</span>
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <p className="font-mono text-[11px] text-[var(--silver)] opacity-60">{product.brand}</p>
                  <h3 className="text-sm text-[var(--platinum)] mt-1 line-clamp-2 min-h-[2.5em]">{product.name}</h3>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">{renderStars(product.rating)}</div>
                    <span className="font-mono text-[11px] text-[var(--silver)]">({product.reviews})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="font-headings text-lg text-[var(--shark-orange)]">{product.price} DH</span>
                    {product.oldPrice && (
                      <span className="text-sm text-[var(--silver)] line-through">{product.oldPrice} DH</span>
                    )}
                  </div>

                  {/* Add to cart */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`w-full h-11 mt-4 rounded-lg font-accent text-[13px] flex items-center justify-center gap-2 transition-all focus-shark ${
                      added
                        ? 'bg-green-600 text-white'
                        : 'bg-[var(--shark-orange)] text-white hover:bg-[var(--shark-orange-dark)]'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {added ? 'AJOUTÉ !' : 'AJOUTER'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
