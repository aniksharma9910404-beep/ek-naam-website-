import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Heart, MessageCircle, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, CategorySlug, PRODUCTS, Product } from './data/catalog';
import { BRAND_CONFIG, buildWhatsAppUrl } from './data/brandConfig';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { CartItem, CartWishlistDrawer } from './components/CartWishlistDrawer';
import { EditorialSections } from './components/EditorialSections';
import { SupportSections } from './components/SupportSections';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ResilientImage } from './components/ResilientImage';

const STORAGE_CART = 'eknaam_cart_v1';
const STORAGE_WISHLIST = 'eknaam_wishlist_v1';
const STORAGE_WA = 'eknaam_whatsapp_v1';

function readInitialProductFromUrl(): Product | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/product\/([a-z0-9-]+)\/?$/i);
  if (!match) return null;
  return PRODUCTS.find((p) => p.slug === match[1]) ?? null;
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() =>
    readInitialProductFromUrl()
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      if (!raw) return [];
      const parsed: { productId: string; variantId: string; quantity: number }[] = JSON.parse(raw);
      return parsed
        .map((entry) => {
          const prod = PRODUCTS.find((p) => p.id === entry.productId);
          if (!prod) return null;
          return { product: prod, variantId: entry.variantId, quantity: entry.quantity };
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_WISHLIST);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [whatsappNumber, setWhatsappNumber] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_WA) || BRAND_CONFIG.defaultWhatsAppNumber;
    } catch {
      return BRAND_CONFIG.defaultWhatsAppNumber;
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'bag' | 'wishlist'>('bag');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [spotlightFilter, setSpotlightFilter] = useState<'all' | 'best-sellers' | 'new-arrivals' | 'wishlist'>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync localStorage
  useEffect(() => {
    try {
      const compact = cartItems.map((c) => ({
        productId: c.product.id,
        variantId: c.variantId,
        quantity: c.quantity,
      }));
      localStorage.setItem(STORAGE_CART, JSON.stringify(compact));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // Ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WA, whatsappNumber);
    } catch {
      // Ignore
    }
  }, [whatsappNumber]);

  // Browser back/forward navigation support for clean /product/:slug URLs
  useEffect(() => {
    const handlePopState = () => {
      setSelectedProduct(readInitialProductFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 2600);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    try {
      window.history.pushState({}, '', `/product/${product.slug}`);
    } catch {
      // Fallback if pushState is restricted
    }
  };

  const handleSelectProductBySlug = (slug: string) => {
    const found = PRODUCTS.find((p) => p.slug === slug);
    if (found) handleSelectProduct(found);
  };

  const handleBackToShop = () => {
    setSelectedProduct(null);
    try {
      window.history.pushState({}, '', '/');
    } catch {
      // Fallback
    }
    window.setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (selectedProduct) {
      setSelectedProduct(null);
      try {
        window.history.pushState({}, '', '/');
      } catch {
        // Fallback
      }
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: Product, variantId?: string, quantity = 1) => {
    const targetVariant = variantId ?? product.variants[0]?.id ?? 'std';
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.variantId === targetVariant
      );
      if (idx > -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, variantId: targetVariant, quantity }];
    });
    showToast(`${product.name} added to your shopping bag`);
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.variantId === variantId))
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleMoveWishlistToBag = (product: Product) => {
    handleAddToCart(product);
    setDrawerTab('bag');
  };

  const handleSelectCollectionCategory = (cat: CategorySlug) => {
    setActiveCategory(cat);
    setSpotlightFilter('all');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSpotlight =
        spotlightFilter === 'all' ||
        (spotlightFilter === 'best-sellers' && product.isBestSeller) ||
        (spotlightFilter === 'new-arrivals' && product.isNewArrival) ||
        (spotlightFilter === 'wishlist' && wishlistIds.includes(product.id));

      const matchesSearch =
        q.length === 0 ||
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.collectionName.toLowerCase().includes(q);

      return matchesCategory && matchesSpotlight && matchesSearch;
    });
  }, [activeCategory, spotlightFilter, searchQuery, wishlistIds]);

  const bestSellers = useMemo(() => PRODUCTS.filter((p) => p.isBestSeller), []);
  const newArrivals = useMemo(() => PRODUCTS.filter((p) => p.isNewArrival), []);
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const heroWhatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Namaste EK NAAM Concierge, I would like to explore and order from your luxury Indian incense and dhoop collection.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#141413]">
      <Navbar
        cartCount={totalBagCount}
        wishlistCount={wishlistProducts.length}
        onOpenBag={(tab = 'bag') => {
          setDrawerTab(tab);
          setDrawerOpen(true);
        }}
        onNavigateSection={handleNavigateSection}
      />

      {selectedProduct ? (
        <ProductDetailView
          product={selectedProduct}
          relatedProducts={PRODUCTS.filter((p) => p.id !== selectedProduct.id)}
          whatsappNumber={whatsappNumber}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onBackToShop={handleBackToShop}
          onSelectProduct={handleSelectProduct}
        />
      ) : (
        <main className="flex-1">
          {/* 1. Home Hero */}
          <section
            id="home"
            className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center bg-[#141413] overflow-hidden"
          >
            <ResilientImage
              src="/src/assets/images/eknaam_hero_incense_1797072453300.jpg"
              alt="EK NAAM luxury Indian dhoop stick burning in matte black and antique brass burner"
              loading="eager"
              fallbackTitle="EK NAAM Sanctuary"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#141413]/92 via-[#141413]/70 to-[#141413]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#D4B475] mb-4">
                  Indian Luxury Fragrance Atelier
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-medium text-[#FAF7F2] leading-[1.06] text-balance">
                  Sacred Indian Fragrance, Crafted in Quiet Devotion
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-xl">
                  Handcrafted Chandan Dhoop, Mysore Sandalwood, Mogra &amp; Gulab offerings, and hand-rolled masala incense sticks made in India for serene homes and rituals.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('shop')}
                    className="h-12 px-7 bg-[#B8924A] text-[#141413] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#D4B475] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={heroWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 px-6 border border-[#FAF7F2]/40 text-[#FAF7F2] text-sm font-medium inline-flex items-center gap-2 hover:border-[#D4B475] hover:text-[#D4B475] transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 3. Shop All Products (Search, Categories & All 10 Formulations) */}
          <section id="shop" className="py-16 lg:py-24 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#141413]/10">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                    Complete Catalog
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] text-balance">
                    Shop All Incense &amp; Dhoop
                  </h2>
                </div>

                {/* Live Product Search & Wishlist Toggle */}
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  <div className="relative flex-1 sm:w-72">
                    <Search
                      className="w-4 h-4 text-[#141413]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Chandan, Mogra, Masala..."
                      aria-label="Search EK NAAM products"
                      className="w-full h-11 pl-10 pr-9 bg-[#F1ECE1]/70 border border-[#141413]/15 text-sm text-[#141413] placeholder:text-[#141413]/45 focus:outline-none focus:border-[#8C6B2E]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#141413]/50 hover:text-[#141413] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setDrawerTab('wishlist');
                      setDrawerOpen(true);
                    }}
                    className="h-11 px-4 border border-[#141413]/20 text-xs font-medium text-[#141413] inline-flex items-center justify-center gap-2 hover:border-[#8C6B2E] hover:text-[#8C6B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Heart className="w-4 h-4" aria-hidden="true" />
                    <span>Wishlist ({wishlistProducts.length})</span>
                  </button>
                </div>
              </div>

              {/* Category Filter Tabs & Spotlight Switch */}
              <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filter by product category"
                  className="flex flex-wrap items-center gap-1.5 bg-[#F1ECE1] p-1"
                >
                  {CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#141413] text-[#FAF7F2]'
                            : 'text-[#141413]/75 hover:text-[#141413]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 text-xs overflow-x-auto pb-1 md:pb-0">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'best-sellers', label: 'Best Sellers' },
                    { id: 'new-arrivals', label: 'New Arrivals' },
                    { id: 'wishlist', label: 'Saved' },
                  ].map((opt) => {
                    const active = spotlightFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSpotlightFilter(
                            opt.id as 'all' | 'best-sellers' | 'new-arrivals' | 'wishlist'
                          )
                        }
                        className={`px-3 py-1.5 border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#8C6B2E] bg-[#8C6B2E] text-[#FAF7F2]'
                            : 'border-[#141413]/15 text-[#141413]/75 hover:border-[#141413]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="my-16 py-16 px-6 border border-[#141413]/10 bg-[#F1ECE1]/50 text-center">
                  <p className="font-display text-2xl text-[#141413]">
                    No fragrances match your current filter
                  </p>
                  <p className="mt-2 text-sm text-[#141413]/65">
                    Try clearing your search or viewing all EK NAAM creations.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                      setSpotlightFilter('all');
                    }}
                    className="mt-5 px-5 py-2.5 bg-[#141413] text-[#FAF7F2] text-xs font-medium hover:bg-[#2A2926] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      whatsappNumber={whatsappNumber}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onAddToCart={(p) => handleAddToCart(p)}
                      onSelectProduct={handleSelectProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          <EditorialSections
            bestSellers={bestSellers}
            newArrivals={newArrivals}
            whatsappNumber={whatsappNumber}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onSelectProduct={handleSelectProduct}
            onSelectCollectionCategory={handleSelectCollectionCategory}
          />
        </main>
      )}

      <SupportSections
        whatsappNumber={whatsappNumber}
        onUpdateWhatsAppNumber={setWhatsappNumber}
        onNavigateSection={handleNavigateSection}
        onSelectProductBySlug={handleSelectProductBySlug}
      />

      <FloatingWhatsApp whatsappNumber={whatsappNumber} />

      <CartWishlistDrawer
        isOpen={drawerOpen}
        activeTab={drawerTab}
        onTabChange={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        cartItems={cartItems}
        wishlistProducts={wishlistProducts}
        whatsappNumber={whatsappNumber}
        onUpdateWhatsAppNumber={setWhatsappNumber}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onToggleWishlist={handleToggleWishlist}
        onMoveWishlistToBag={handleMoveWishlistToBag}
        onClearBag={() => setCartItems([])}
      />

      {/* Non-intrusive Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-40 bg-[#141413] text-[#FAF7F2] border border-[#B8924A]/50 px-4 py-3 shadow-xl flex items-center gap-4 text-xs"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setDrawerTab('bag');
              setDrawerOpen(true);
            }}
            className="text-[#D4B475] font-semibold underline cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
