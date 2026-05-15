import { useEffect, useRef, useState } from 'react';
import { CartProvider } from '@/hooks/useCart';
import { WishlistProvider } from '@/hooks/useWishlist';
import { UIProvider } from '@/hooks/useUI';
import { useLenisInit } from '@/hooks/useLenis';
import Header from '@/components/Header';
import MegaMenu from '@/components/MegaMenu';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import HeroSection from '@/sections/HeroSection';
import CategoriesSection from '@/sections/CategoriesSection';
import FeaturedProductsSection from '@/sections/FeaturedProductsSection';
import WhyChooseUsSection from '@/sections/WhyChooseUsSection';
import StickyParallaxSection from '@/sections/StickyParallaxSection';
import BrandPartnersSection from '@/sections/BrandPartnersSection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import HowItWorksSection from '@/sections/HowItWorksSection';
import GaragePromoSection from '@/sections/GaragePromoSection';
import BlogSection from '@/sections/BlogSection';
import NewsletterBanner from '@/sections/NewsletterBanner';

function AppContent() {
  useLenisInit();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const glowRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  // Mouse glow effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX - 100, y: e.clientY - 100 };
    };

    window.addEventListener('mousemove', handleMouseMove);

    let rafId: number;
    const animate = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.12;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.12;
      setMousePos({ x: currentRef.current.x, y: currentRef.current.y });
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="relative min-h-[100dvh] bg-[var(--obsidian)]">
      {/* Mouse glow - desktop only */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none z-[2] hidden lg:block"
        style={{
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,99,18,0.08) 0%, transparent 70%)',
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          willChange: 'transform',
        }}
      />

      {/* Navigation */}
      <Header />
      <MegaMenu />
      <CartDrawer />

      {/* Main Content */}
      <main>
        <HeroSection />
        <CategoriesSection />
        <FeaturedProductsSection />
        <WhyChooseUsSection />
        <StickyParallaxSection />
        <BrandPartnersSection />
        <TestimonialsSection />
        <HowItWorksSection />
        <GaragePromoSection />
        <BlogSection />
        <NewsletterBanner />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <UIProvider>
          <AppContent />
        </UIProvider>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
