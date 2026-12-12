import React, { useState } from 'react';
import { Heart, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/brandConfig';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  product: Product;
  variantId: string;
  quantity: number;
}

interface CartWishlistDrawerProps {
  isOpen: boolean;
  activeTab: 'bag' | 'wishlist';
  onTabChange: (tab: 'bag' | 'wishlist') => void;
  onClose: () => void;
  cartItems: CartItem[];
  wishlistProducts: Product[];
  whatsappNumber: string;
  onUpdateWhatsAppNumber: (next: string) => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onMoveWishlistToBag: (product: Product) => void;
  onClearBag: () => void;
}

export const CartWishlistDrawer: React.FC<CartWishlistDrawerProps> = ({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  cartItems,
  wishlistProducts,
  whatsappNumber,
  onUpdateWhatsAppNumber,
  onUpdateQuantity,
  onRemoveItem,
  onToggleWishlist,
  onMoveWishlistToBag,
  onClearBag,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [showNumberConfig, setShowNumberConfig] = useState(false);

  if (!isOpen) return null;

  const totalUnits = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const buildCartCheckoutMessage = () => {
    const lines = [
      'Namaste EK NAAM Concierge,',
      '',
      'I would like to place an order / request confirmation for the following items:',
      '',
    ];

    cartItems.forEach((item, index) => {
      const variant =
        item.product.variants.find((v) => v.id === item.variantId) ?? item.product.variants[0];
      lines.push(
        `${index + 1}. ${item.product.name} (${variant?.label ?? '[Standard Pack]'}) × ${item.quantity}`
      );
    });

    lines.push('');
    if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
    if (customerCity.trim()) lines.push(`City / Pincode: ${customerCity.trim()}`);
    if (customerNotes.trim()) lines.push(`Notes: ${customerNotes.trim()}`);
    lines.push('', 'Please share final pricing, availability, and dispatch options.');
    return lines.join('\n');
  };

  const whatsappCheckoutUrl = buildWhatsAppUrl(whatsappNumber, buildCartCheckoutMessage());

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag and Wishlist">
      <div
        className="fixed inset-0 bg-[#141413]/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full flex flex-col shadow-2xl border-l border-[#141413]/15">
        {/* Header & Segmented Tab Bar */}
        <div className="p-5 sm:p-6 border-b border-[#141413]/10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-medium text-[#141413]">
              Your Selection
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 inline-flex items-center justify-center text-[#141413] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-1 p-1 bg-[#F1ECE1]">
            <button
              type="button"
              onClick={() => onTabChange('bag')}
              className={`py-2 px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'bag'
                  ? 'bg-[#141413] text-[#FAF7F2]'
                  : 'text-[#141413]/75 hover:text-[#141413]'
              }`}
            >
              Shopping Bag ({totalUnits})
            </button>
            <button
              type="button"
              onClick={() => onTabChange('wishlist')}
              className={`py-2 px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'wishlist'
                  ? 'bg-[#141413] text-[#FAF7F2]'
                  : 'text-[#141413]/75 hover:text-[#141413]'
              }`}
            >
              Wishlist ({wishlistProducts.length})
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeTab === 'bag' ? (
            cartItems.length === 0 ? (
              <div className="py-16 text-center">
                <ShoppingBag className="w-8 h-8 mx-auto text-[#8C6B2E] mb-3" aria-hidden="true" />
                <p className="font-display text-2xl text-[#141413]">Your bag is currently empty</p>
                <p className="mt-2 text-sm text-[#141413]/65 max-w-xs mx-auto">
                  Explore our Chandan Dhoop, floral incense cylinders, and gift coffrets to begin your enquiry.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs text-[#141413]/65">
                  <span>{totalUnits} item{totalUnits === 1 ? '' : 's'} selected</span>
                  <button
                    type="button"
                    onClick={onClearBag}
                    className="underline hover:text-[#141413] cursor-pointer"
                  >
                    Clear bag
                  </button>
                </div>

                <ul className="divide-y divide-[#141413]/10">
                  {cartItems.map((item) => {
                    const variant =
                      item.product.variants.find((v) => v.id === item.variantId) ??
                      item.product.variants[0];
                    return (
                      <li key={`${item.product.id}-${item.variantId}`} className="py-4 flex gap-4">
                        <div className="w-20 h-20 bg-[#F1ECE1] shrink-0 overflow-hidden border border-[#141413]/10">
                          <ResilientImage
                            src={item.product.gallery[0].src}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-lg font-medium text-[#141413] leading-tight">
                              {item.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.product.id, item.variantId)}
                              className="text-[#141413]/45 hover:text-[#141413] p-1 cursor-pointer"
                              aria-label={`Remove ${item.product.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#141413]/60 mt-0.5 truncate">
                            {variant?.label}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#141413]/20 h-8">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.product.id, item.variantId, -1)}
                                className="w-8 h-full inline-flex items-center justify-center hover:bg-[#F1ECE1] cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.product.id, item.variantId, 1)}
                                className="w-8 h-full inline-flex items-center justify-center hover:bg-[#F1ECE1] cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-xs font-medium text-[#141413] tabular-nums">
                              {variant?.priceLabel ?? item.product.priceLabel}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Customer Details for WhatsApp Checkout */}
                <div className="pt-4 border-t border-[#141413]/10 space-y-3">
                  <p className="text-xs font-semibold text-[#141413]">
                    Customer Details for WhatsApp Enquiry
                  </p>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-3 py-2.5 text-sm bg-[#F1ECE1]/60 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E]"
                  />
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    placeholder="Delivery City & Pincode"
                    className="w-full px-3 py-2.5 text-sm bg-[#F1ECE1]/60 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E]"
                  />
                  <textarea
                    rows={2}
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Optional gifting or wholesale note"
                    className="w-full px-3 py-2.5 text-sm bg-[#F1ECE1]/60 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E] resize-none"
                  />
                </div>
              </div>
            )
          ) : wishlistProducts.length === 0 ? (
            <div className="py-16 text-center">
              <Heart className="w-8 h-8 mx-auto text-[#8C6B2E] mb-3" aria-hidden="true" />
              <p className="font-display text-2xl text-[#141413]">Your wishlist is empty</p>
              <p className="mt-2 text-sm text-[#141413]/65 max-w-xs mx-auto">
                Save your favourite incense sticks and dhoop jars while browsing the collection.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#141413]/10">
              {wishlistProducts.map((product) => (
                <li key={product.id} className="py-4 flex gap-4">
                  <div className="w-20 h-20 bg-[#F1ECE1] shrink-0 overflow-hidden border border-[#141413]/10">
                    <ResilientImage
                      src={product.gallery[0].src}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-medium text-[#141413] leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#141413]/60 mt-0.5">{product.priceLabel}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onMoveWishlistToBag(product)}
                        className="px-3 py-1.5 bg-[#141413] text-[#FAF7F2] text-xs font-medium hover:bg-[#2A2926] cursor-pointer"
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        className="px-2.5 py-1.5 border border-[#141413]/20 text-xs text-[#141413]/75 hover:text-[#141413] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Checkout Action */}
        {activeTab === 'bag' && cartItems.length > 0 && (
          <div className="p-5 sm:p-6 border-t border-[#141413]/10 bg-[#F1ECE1]">
            <p className="text-xs text-[#141413]/70 leading-relaxed mb-3">
              Orders are confirmed directly on WhatsApp with our EK NAAM concierge. No automated payment is charged here.
            </p>

            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 px-5 bg-[#141413] text-[#FAF7F2] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#2A2926] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
              <span>Checkout on WhatsApp</span>
            </a>

            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={() => setShowNumberConfig((prev) => !prev)}
                className="text-[11px] text-[#141413]/60 underline hover:text-[#141413] cursor-pointer"
              >
                WhatsApp target: {whatsappNumber} (Configure)
              </button>

              {showNumberConfig && (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => onUpdateWhatsAppNumber(e.target.value)}
                    placeholder="91XXXXXXXXXX"
                    className="flex-1 px-2.5 py-1.5 text-xs bg-[#FAF7F2] border border-[#141413]/20"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
