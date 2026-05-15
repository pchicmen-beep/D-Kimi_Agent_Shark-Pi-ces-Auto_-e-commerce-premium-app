import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

interface WishlistContextType {
  productIds: number[];
  toggleWishlist: (productId: number) => void;
  isWished: (productId: number) => boolean;
  count: number;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

const STORAGE_KEY = 'shark-wishlist';

function loadWishlist(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveWishlist(ids: number[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [productIds, setProductIds] = useState<number[]>(loadWishlist);

  useEffect(() => {
    saveWishlist(productIds);
  }, [productIds]);

  const toggleWishlist = useCallback((productId: number) => {
    setProductIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWished = useCallback(
    (productId: number) => productIds.includes(productId),
    [productIds]
  );

  return (
    <WishlistContext.Provider
      value={{ productIds, toggleWishlist, isWished, count: productIds.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
