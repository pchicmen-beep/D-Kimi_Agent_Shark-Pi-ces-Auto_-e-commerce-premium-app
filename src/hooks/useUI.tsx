import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Product } from '@/types';

interface UIContextType {
  megaMenuOpen: boolean;
  cartOpen: boolean;
  quickViewProduct: Product | null;
  toggleMegaMenu: () => void;
  closeMegaMenu: () => void;
  toggleCart: () => void;
  closeCart: () => void;
  setQuickViewProduct: (product: Product | null) => void;
}

const UIContext = createContext<UIContextType | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const toggleMegaMenu = useCallback(() => {
    setMegaMenuOpen(prev => {
      const next = !prev;
      if (next) setCartOpen(false);
      return next;
    });
  }, []);

  const closeMegaMenu = useCallback(() => setMegaMenuOpen(false), []);

  const toggleCart = useCallback(() => {
    setCartOpen(prev => {
      const next = !prev;
      if (next) setMegaMenuOpen(false);
      return next;
    });
  }, []);

  const closeCart = useCallback(() => setCartOpen(false), []);

  return (
    <UIContext.Provider
      value={{
        megaMenuOpen,
        cartOpen,
        quickViewProduct,
        toggleMegaMenu,
        closeMegaMenu,
        toggleCart,
        closeCart,
        setQuickViewProduct,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
