import { useEffect, useRef } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';

export default function CartDrawer() {
  const { cartOpen, closeCart } = useUI();
  const { items, total, updateQuantity, removeItem } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen]);

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[rgba(10,10,10,0.7)]"
        onClick={closeCart}
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="absolute right-0 top-0 bottom-0 w-full max-w-[420px] bg-[var(--gunmetal)] border-l border-[var(--border-subtle)] flex flex-col"
        style={{ animation: 'slideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--border-subtle)]">
          <h2 className="font-headings text-lg text-[var(--platinum)]">
            VOTRE PANIER
            {items.length > 0 && (
              <span className="ml-2 text-sm text-[var(--shark-orange)]">({items.length})</span>
            )}
          </h2>
          <button
            onClick={closeCart}
            className="w-10 h-10 flex items-center justify-center text-[var(--platinum)] hover:text-[var(--shark-orange)] transition-colors focus-shark rounded-lg"
            aria-label="Fermer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-12 h-12 text-[var(--charcoal)] mb-4" />
              <p className="text-[var(--silver)] mb-6">Votre panier est vide</p>
              <button
                onClick={closeCart}
                className="px-6 py-3 border border-[var(--shark-orange)] text-[var(--shark-orange)] rounded-lg font-accent text-sm hover:bg-[var(--shark-orange)] hover:text-white transition-all"
              >
                CONTINUER LES ACHATS
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 rounded-xl bg-[var(--obsidian)] border border-[var(--border-subtle)]"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--platinum)] truncate">{item.product.name}</p>
                    <p className="font-accent text-sm text-[var(--shark-orange)] mt-1">
                      {item.product.price} DH
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded bg-[var(--charcoal)] text-[var(--platinum)] hover:bg-[var(--shark-orange)] hover:text-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm text-[var(--platinum)] w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded bg-[var(--charcoal)] text-[var(--platinum)] hover:bg-[var(--shark-orange)] hover:text-white transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-auto w-7 h-7 flex items-center justify-center text-[var(--silver)] hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-accent text-sm text-[var(--silver)]">SOUS-TOTAL</span>
              <span className="font-headings text-lg text-[var(--platinum)]">{total} DH</span>
            </div>
            <p className="font-mono text-[11px] text-[var(--silver)] mb-4 opacity-60">
              Frais de livraison calculés à l'étape suivante
            </p>
            <button className="w-full h-[52px] bg-[var(--shark-orange)] text-white rounded-lg font-accent text-sm hover:bg-[var(--shark-orange-dark)] transition-colors">
              COMMANDER
            </button>
            <button
              onClick={closeCart}
              className="w-full mt-3 text-center text-sm text-[var(--silver)] hover:text-[var(--platinum)] transition-colors"
            >
              Continuer les achats
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
