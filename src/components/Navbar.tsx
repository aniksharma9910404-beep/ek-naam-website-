import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { EkNaamLogo } from './EkNaamLogo';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenBag: (tab?: 'bag' | 'wishlist') => void;
  onNavigateSection: (sectionId: string) => void;
}

const DESKTOP_NAV_LINKS = [
  { label: 'Shop', target: 'shop' },
  { label: 'Collections', target: 'collections' },
  { label: 'Best Sellers', target: 'best-sellers' },
  { label: 'Our Craft', target: 'craft' },
  { label: 'Contact', target: 'contact' },
];

const MOBILE_DRAWER_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Shop All Products', target: 'shop' },
  { label: 'Premium Collections', target: 'collections' },
  { label: 'Best Sellers', target: 'best-sellers' },
  { label: 'New Arrivals', target: 'new-arrivals' },
  { label: 'About EK NAAM', target: 'about' },
  { label: 'Our Craft & Manufacturing', target: 'craft' },
  { label: 'Ingredients & Fragrance', target: 'ingredients' },
  { label: 'Customer Reviews', target: 'reviews' },
  { label: 'FAQ', target: 'faq' },
  { label: 'Contact & WhatsApp Support', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenBag,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(target);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] rounded-sm shrink-0"
            aria-label="EK NAAM Home"
          >
            <EkNaamLogo variant="dark" size="md" />
          </a>

          {/* Zone 2: 5 Concise Single-Line Text Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#141413]/80"
          >
            {DESKTOP_NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.target);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#141413] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#B8924A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBag('bag')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#141413] text-[#FAF7F2] hover:bg-[#262522] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] cursor-pointer"
              aria-label={`Open shopping bag, ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
              <span>Bag</span>
              <span className="tabular-nums text-[#D4B475]">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#141413]/15 text-[#141413] hover:bg-[#F1ECE1] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#141413]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative ml-auto w-full max-w-sm bg-[#FAF7F2] h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl border-l border-[#141413]/10">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#141413]/10">
                <EkNaamLogo variant="dark" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 inline-flex items-center justify-center text-[#141413] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col divide-y divide-[#141413]/8">
                {MOBILE_DRAWER_LINKS.map((item) => (
                  <a
                    key={item.target}
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.target);
                    }}
                    className="py-3.5 text-base font-medium text-[#141413] hover:text-[#8C6B2E] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#141413]/10 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBag('wishlist');
                }}
                className="py-3 px-4 border border-[#141413]/20 text-sm font-medium text-[#141413] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
              >
                Wishlist ({wishlistCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBag('bag');
                }}
                className="py-3 px-4 bg-[#141413] text-[#FAF7F2] text-sm font-medium hover:bg-[#262522] transition-colors cursor-pointer"
              >
                Bag ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
