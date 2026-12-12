import React from 'react';
import { Heart, MessageCircle, ShoppingBag } from 'lucide-react';
import { Product } from '../data/catalog';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../data/brandConfig';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  whatsappNumber: string;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  whatsappNumber,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  const primaryImage = product.gallery[0];
  const secondaryImage = product.gallery[1] ?? product.gallery[0];

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    buildProductEnquiryMessage({
      productName: product.name,
      variantLabel: product.variants[0]?.label ?? '[Standard Pack]',
      quantity: 1,
    })
  );

  return (
    <article className="group flex flex-col bg-[#FAF7F2] border border-[#141413]/10 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#B8924A]/60">
      {/* Image Canvas: 4:3 with hover secondary frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE1]">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
          aria-label={`View ${product.name} details and gallery`}
        >
          <ResilientImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            objectPosition={primaryImage.objectPosition}
            zoomScale={primaryImage.zoomScale}
            fallbackTitle={product.name}
            className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-0"
          />
          <ResilientImage
            src={secondaryImage.src}
            alt={secondaryImage.alt}
            objectPosition={secondaryImage.objectPosition}
            zoomScale={secondaryImage.zoomScale}
            fallbackTitle={product.name}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </button>

        {/* Functional Wishlist Action */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-10 h-10 bg-[#FAF7F2]/90 backdrop-blur-xs border border-[#141413]/10 inline-flex items-center justify-center text-[#141413] hover:text-[#8C6B2E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? 'fill-[#8C6B2E] text-[#8C6B2E]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Metadata & Actions */}
      <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Unboxed Metadata with typographic separator */}
          <div className="flex items-center gap-2 text-xs text-[#141413]/65 mb-2">
            <span>{product.categoryLabel}</span>
            {product.badge && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#8C6B2E] font-medium">{product.badge}</span>
              </>
            )}
          </div>

          <h3 className="font-display text-2xl font-medium text-[#141413] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:text-[#8C6B2E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 text-sm text-[#141413]/70 leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#141413]/10">
          <div className="flex items-baseline justify-between gap-3 mb-4">
            <span className="text-sm font-semibold text-[#141413] tabular-nums">
              {product.priceLabel}
            </span>
            <span className="text-xs text-[#141413]/55 truncate max-w-[170px]">
              {product.variants[0]?.label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#141413] text-[#FAF7F2] text-xs font-medium hover:bg-[#2A2926] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#D4B475]" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#141413]/25 text-[#141413] text-xs font-medium hover:border-[#8C6B2E] hover:text-[#8C6B2E] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
