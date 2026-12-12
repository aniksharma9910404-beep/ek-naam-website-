import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
  ZoomIn,
} from 'lucide-react';
import { Product } from '../data/catalog';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../data/brandConfig';
import { ResilientImage } from './ResilientImage';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  whatsappNumber: string;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
  onBackToShop: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
  whatsappNumber,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBackToShop,
  onSelectProduct,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? 'std');
  const [quantity, setQuantity] = useState(1);
  const [customNote, setCustomNote] = useState('');
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [hoverZoomPos, setHoverZoomPos] = useState<{ x: number; y: number } | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset gallery and variant when navigating between products
  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedVariantId(product.variants[0]?.id ?? 'std');
    setQuantity(1);
    setCustomNote('');
    setIsZoomModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  // Dynamic SEO title, meta description & Product Schema.org JSON-LD
  useEffect(() => {
    const prevTitle = document.title;
    document.title = product.seoTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) {
      metaDesc.setAttribute('content', product.seoDescription);
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'eknaam-product-jsonld';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.storyDescription,
      category: product.categoryLabel,
      brand: {
        '@type': 'Brand',
        name: 'EK NAAM',
      },
      image: product.gallery.map((g) => g.src),
    });
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      const existing = document.getElementById('eknaam-product-jsonld');
      if (existing) existing.remove();
    };
  }, [product]);

  const activeImage = product.gallery[activeImageIdx] ?? product.gallery[0];
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    buildProductEnquiryMessage({
      productName: product.name,
      variantLabel: selectedVariant?.label ?? '[Standard Pack]',
      quantity,
      customerNote: customNote,
    })
  );

  const handleAdd = () => {
    onAddToCart(product, selectedVariant?.id ?? 'std', quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <main className="bg-[#FAF7F2] min-h-screen pb-24 lg:pb-16">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#141413]/10 bg-[#F1ECE1]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#141413] hover:text-[#8C6B2E] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Products</span>
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs text-[#141413]/60">
            <button type="button" onClick={onBackToShop} className="hover:text-[#141413] cursor-pointer">
              Shop
            </button>
            <span aria-hidden="true">/</span>
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#141413] font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Contiguous Purchase Module */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Multi-View Gallery with Interactive Zoom */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE1] border border-[#141413]/10 group cursor-zoom-in"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setHoverZoomPos({ x, y });
              }}
              onMouseLeave={() => setHoverZoomPos(null)}
              onClick={() => setIsZoomModalOpen(true)}
            >
              <ResilientImage
                src={activeImage.src}
                alt={activeImage.alt}
                objectPosition={activeImage.objectPosition}
                zoomScale={activeImage.zoomScale}
                loading="eager"
                fallbackTitle={product.name}
                className="w-full h-full object-cover transition-transform duration-200"
              />

              {/* Subtle Interactive Hover Loupe Overlay on Desktop */}
              {hoverZoomPos && (
                <div
                  className="hidden lg:block absolute inset-0 pointer-events-none transition-opacity duration-150"
                  style={{
                    backgroundImage: `url(${activeImage.src})`,
                    backgroundPosition: `${hoverZoomPos.x}% ${hoverZoomPos.y}%`,
                    backgroundSize: '185%',
                    backgroundRepeat: 'no-repeat',
                  }}
                  aria-hidden="true"
                />
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomModalOpen(true);
                }}
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 bg-[#141413]/85 text-[#FAF7F2] text-xs font-medium backdrop-blur-xs hover:bg-[#141413] transition-colors cursor-pointer"
                aria-label="Open full-screen image zoom"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#D4B475]" aria-hidden="true" />
                <span>Zoom · {activeImage.viewLabel}</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((item, idx) => {
                const isActive = idx === activeImageIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`group text-left border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] ${
                      isActive
                        ? 'border-[#141413] bg-[#F1ECE1]'
                        : 'border-[#141413]/12 bg-[#FAF7F2] hover:border-[#8C6B2E]'
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#F1ECE1]">
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        objectPosition={item.objectPosition}
                        zoomScale={item.zoomScale}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-2 py-1.5 text-[11px] font-medium text-[#141413]/80 truncate">
                      {item.viewLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-2 text-xs text-[#141413]/65 mb-3">
              <span>{product.collectionName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.originNote}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#141413] leading-[1.12] text-balance">
              {product.name}
            </h1>
            <p className="mt-1.5 font-display italic text-xl text-[#8C6B2E]">{product.subtitle}</p>

            {/* Price Placeholder Block */}
            <div className="mt-5 pb-5 border-b border-[#141413]/10 flex items-baseline justify-between gap-4">
              <div>
                <span className="text-2xl font-semibold text-[#141413] tabular-nums">
                  {selectedVariant?.priceLabel ?? product.priceLabel}
                </span>
                <p className="text-xs text-[#141413]/60 mt-1">
                  Placeholder pricing · Confirm final pack rate &amp; shipping on WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  isWishlisted
                    ? 'border-[#8C6B2E] text-[#8C6B2E] bg-[#F1ECE1]'
                    : 'border-[#141413]/20 text-[#141413] hover:border-[#141413]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#8C6B2E]' : ''}`} aria-hidden="true" />
                <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#141413]/80 leading-relaxed">
              {product.storyDescription}
            </p>

            {/* Variant / Pack Selector */}
            <div className="mt-6">
              <label className="block text-xs font-semibold text-[#141413] mb-2.5">
                Select Pack / Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-4 py-3 text-left text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#141413] bg-[#141413] text-[#FAF7F2]'
                          : 'border-[#141413]/20 bg-[#FAF7F2] text-[#141413] hover:border-[#8C6B2E]'
                      }`}
                    >
                      <span className="block truncate">{variant.label}</span>
                      <span
                        className={`block mt-0.5 tabular-nums ${
                          active ? 'text-[#D4B475]' : 'text-[#141413]/60'
                        }`}
                      >
                        {variant.priceLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="inline-flex items-center border border-[#141413]/20 bg-[#FAF7F2] h-12 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-full inline-flex items-center justify-center text-[#141413] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-full inline-flex items-center justify-center text-[#141413] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 px-6 bg-[#141413] text-[#FAF7F2] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#2A2926] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
                <span>{addedFeedback ? 'Added to Shopping Bag' : 'Add to Shopping Bag'}</span>
              </button>
            </div>

            {/* Optional Enquiry Note + Direct WhatsApp Order */}
            <div className="mt-4 p-4 bg-[#F1ECE1] border border-[#141413]/10">
              <label htmlFor="pdp-wa-note" className="block text-xs font-medium text-[#141413]/80 mb-2">
                Optional Enquiry Note (Gifting, Bulk Quantity, or Delivery City)
              </label>
              <input
                id="pdp-wa-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="e.g., Needed for Diwali gifting in Delhi"
                className="w-full px-3 py-2.5 text-sm bg-[#FAF7F2] border border-[#141413]/15 text-[#141413] placeholder:text-[#141413]/40 focus:outline-none focus:border-[#8C6B2E]"
              />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full h-12 px-5 bg-[#8C6B2E] text-[#FAF7F2] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#755723] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Fragrance Architecture & Editable Specifications */}
            <div className="mt-8 border-t border-[#141413]/10 divide-y divide-[#141413]/10 text-sm">
              <div className="py-4">
                <h2 className="font-display text-lg font-medium text-[#141413] mb-2">
                  Olfactory Architecture
                </h2>
                <dl className="space-y-1.5 text-xs sm:text-sm text-[#141413]/75">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#141413]/55 shrink-0">Opening</dt>
                    <dd className="text-right">{product.fragranceArchitecture.opening}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#141413]/55 shrink-0">Heart</dt>
                    <dd className="text-right">{product.fragranceArchitecture.heart}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#141413]/55 shrink-0">Lingering Trail</dt>
                    <dd className="text-right">{product.fragranceArchitecture.lingering}</dd>
                  </div>
                </dl>
              </div>

              <div className="py-4 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#141413]/55">Burn Duration</span>
                  <span className="text-[#141413] text-right">{product.burnTimePlaceholder}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#141413]/55">Ingredients</span>
                  <span className="text-[#141413] text-right">{product.ingredientsPlaceholder}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#141413]/55">Quality Standard</span>
                  <span className="text-[#141413] text-right">{product.certificationPlaceholder}</span>
                </div>
              </div>

              <div className="py-4">
                <h3 className="text-xs font-semibold text-[#141413] mb-1">Ritual Guidance</h3>
                <p className="text-xs sm:text-sm text-[#141413]/75 leading-relaxed">
                  {product.ritualGuide}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Creations */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#141413]/10 bg-[#F1ECE1]/50 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-medium text-[#141413] mb-8">
              Continue Exploring EK NAAM
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedProducts.slice(0, 3).map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  whatsappNumber={whatsappNumber}
                  isWishlisted={false}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={(p) => onAddToCart(p, p.variants[0]?.id ?? 'std', 1)}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Zoom Modal */}
      {isZoomModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#141413]/95 flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image gallery zoom`}
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-[#FAF7F2] mb-4">
            <div className="text-sm">
              <span className="font-display text-xl">{product.name}</span>
              <span className="mx-2 text-[#FAF7F2]/40">·</span>
              <span className="text-xs text-[#D4B475]">{activeImage.viewLabel}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsZoomModalOpen(false)}
              className="w-11 h-11 inline-flex items-center justify-center border border-[#FAF7F2]/20 text-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
              aria-label="Close zoom modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-[4/3] max-h-[75vh] bg-[#1E1D1B] overflow-hidden flex items-center justify-center">
            <ResilientImage
              src={activeImage.src}
              alt={activeImage.alt}
              objectPosition={activeImage.objectPosition}
              zoomScale={activeImage.zoomScale}
              className="w-full h-full object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setActiveImageIdx((i) => (i - 1 + product.gallery.length) % product.gallery.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#141413]/80 text-[#FAF7F2] inline-flex items-center justify-center hover:bg-[#141413] cursor-pointer"
              aria-label="Previous gallery image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveImageIdx((i) => (i + 1) % product.gallery.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#141413]/80 text-[#FAF7F2] inline-flex items-center justify-center hover:bg-[#141413] cursor-pointer"
              aria-label="Next gallery image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
