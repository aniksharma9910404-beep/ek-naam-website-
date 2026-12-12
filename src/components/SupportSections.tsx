import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/brandConfig';
import { EkNaamLogo } from './EkNaamLogo';
import { PRODUCTS } from '../data/catalog';

interface SupportSectionsProps {
  whatsappNumber: string;
  onUpdateWhatsAppNumber: (val: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectProductBySlug: (slug: string) => void;
}

const SAMPLE_REVIEWS = [
  {
    name: 'Ananya Deshmukh',
    city: 'Pune',
    product: 'Premium Chandan Dhoop',
    quote:
      'The sandalwood lingers gently in our living room without feeling heavy or synthetic. The matte black jar sits right on our home altar.',
  },
  {
    name: 'Vikramaditya Rao',
    city: 'Bengaluru',
    product: 'Handmade Masala Incense Sticks',
    quote:
      'Slow-burning masala sticks with real spice warmth. Ordering directly on WhatsApp made customising a family Diwali hamper effortless.',
  },
  {
    name: 'Meera Kapoor',
    city: 'New Delhi',
    product: 'Luxury Gift Boxes',
    quote:
      'We sent the EK NAAM coffrets as housewarming keepsakes—from the suede tray to the solid brass holder, every detail felt thoughtful.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How do I buy EK NAAM dhoop and incense sticks online?',
    a: 'Add your preferred incense sticks, dhoop batti, apothecary jars, or gift boxes to your Shopping Bag, or click "Order on WhatsApp" on any product card. Your selection opens a pre-filled WhatsApp enquiry directly with our team.',
  },
  {
    q: 'Why do prices and pack weights show editable placeholders?',
    a: 'All pack weights, final pricing tiers, ingredient breakdowns, and batch quality disclosures are preserved as editable storefront placeholders so exact figures are confirmed cleanly before dispatch.',
  },
  {
    q: 'Can I enquire about bulk orders, temple supply, or corporate Diwali gifting?',
    a: 'Yes. As a luxury Indian incense and dhoop house, EK NAAM accommodates custom gift boxes, wedding favours, hospitality orders, and wholesale enquiries across India via WhatsApp.',
  },
  {
    q: 'How should I store Premium Dhoop Jars and Handmade Masala Incense Sticks?',
    a: 'Keep lids sealed tightly in a cool, dry place away from direct moisture so the natural botanical fragrance remains vibrant over time.',
  },
];

export const SupportSections: React.FC<SupportSectionsProps> = ({
  whatsappNumber,
  onUpdateWhatsAppNumber,
  onNavigateSection,
  onSelectProductBySlug,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryCity, setEnquiryCity] = useState('');
  const [enquiryProduct, setEnquiryProduct] = useState(PRODUCTS[0].name);
  const [enquiryMessage, setEnquiryMessage] = useState('');

  const handleContactWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Namaste EK NAAM Concierge,',
      '',
      'New Storefront Enquiry:',
      enquiryName.trim() ? `• Name: ${enquiryName.trim()}` : '• Name: [Not provided]',
      enquiryCity.trim() ? `• City: ${enquiryCity.trim()}` : '• City: [Not provided]',
      `• Product Interest: ${enquiryProduct}`,
      enquiryMessage.trim()
        ? `• Message: ${enquiryMessage.trim()}`
        : '• Message: Please share product details and availability.',
    ];
    const url = buildWhatsAppUrl(whatsappNumber, lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directSupportUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Namaste EK NAAM Concierge, I would like assistance choosing an incense or dhoop collection.'
  );

  return (
    <>
      {/* 10. Customer Reviews */}
      <section id="reviews" className="py-16 lg:py-24 bg-[#F1ECE1] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                Patron Voices
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413]">
                Customer Reviews
              </h2>
            </div>
            <p className="text-xs text-[#141413]/60 max-w-sm">
              Representative patron testimonials shown as editable storefront placeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SAMPLE_REVIEWS.map((review) => (
              <figure
                key={review.name}
                className="bg-[#FAF7F2] border border-[#141413]/10 p-6 sm:p-8 flex flex-col justify-between"
              >
                <blockquote className="font-display text-xl sm:text-2xl text-[#141413] leading-relaxed">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#141413]/10">
                  <p className="text-sm font-semibold text-[#141413]">
                    {review.name} <span className="font-normal text-[#141413]/60">· {review.city}</span>
                  </p>
                  <p className="text-xs text-[#8C6B2E] mt-0.5">{review.product}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section id="faq" className="py-16 lg:py-24 bg-[#FAF7F2] border-t border-[#141413]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
              Guidance &amp; Enquiries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#141413]/12 border-y border-[#141413]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[#141413]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8C6B2E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#141413]/75 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Contact Us & 13. WhatsApp Support */}
      <section id="contact" className="py-16 lg:py-24 bg-[#F1ECE1] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Contact Us Enquiry Form -> Composes Live WhatsApp Message */}
            <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#141413]/10 p-6 sm:p-10">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                Direct Enquiries
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141413]">
                Contact EK NAAM
              </h2>
              <p className="mt-2 text-sm text-[#141413]/70">
                Submit your enquiry below to open a pre-filled WhatsApp conversation with our fragrance concierge.
              </p>

              <form onSubmit={handleContactWhatsApp} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={enquiryName}
                      onChange={(e) => setEnquiryName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F1ECE1]/50 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-city" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      City / Location
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={enquiryCity}
                      onChange={(e) => setEnquiryCity(e.target.value)}
                      placeholder="e.g., Mumbai, Jaipur, Delhi"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F1ECE1]/50 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-product" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Product or Enquiry Type
                  </label>
                  <select
                    id="contact-product"
                    value={enquiryProduct}
                    onChange={(e) => setEnquiryProduct(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F1ECE1]/50 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E]"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Wholesale / Dhoop Manufacturer Enquiry">
                      Wholesale / Dhoop Manufacturer Enquiry
                    </option>
                    <option value="Corporate & Wedding Gifting">
                      Corporate &amp; Wedding Gifting
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Enquiry Details
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={enquiryMessage}
                    onChange={(e) => setEnquiryMessage(e.target.value)}
                    placeholder="Tell us what pack quantities, gift sets, or fragrances you are looking for..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F1ECE1]/50 border border-[#141413]/15 focus:outline-none focus:border-[#8C6B2E]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 px-6 bg-[#141413] text-[#FAF7F2] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#2A2926] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
              </form>
            </div>

            {/* 13. WhatsApp Support Card */}
            <div
              id="whatsapp-support"
              className="lg:col-span-5 bg-[#141413] text-[#FAF7F2] p-6 sm:p-10 border border-[#B8924A]/30"
            >
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4B475] mb-3">
                Personal Fragrance Concierge
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#FAF7F2]">
                WhatsApp Support
              </h2>
              <p className="mt-3 text-sm text-[#FAF7F2]/75 leading-relaxed">
                Speak directly with our team for scent recommendations, gift box curation, and order updates.
              </p>

              <div className="mt-6">
                <a
                  href={directSupportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 px-5 bg-[#B8924A] text-[#141413] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#D4B475] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp Now</span>
                </a>
              </div>

              {/* Editable WhatsApp Number Configuration for Store Owner */}
              <div className="mt-6 pt-6 border-t border-[#FAF7F2]/15">
                <label htmlFor="wa-config-input" className="block text-xs font-medium text-[#D4B475] mb-1.5">
                  Active Storefront WhatsApp Number (With Country Code)
                </label>
                <input
                  id="wa-config-input"
                  type="text"
                  value={whatsappNumber}
                  onChange={(e) => onUpdateWhatsAppNumber(e.target.value)}
                  placeholder="91XXXXXXXXXX"
                  className="w-full px-3 py-2 text-sm bg-[#1E1D1B] border border-[#FAF7F2]/20 text-[#FAF7F2] focus:outline-none focus:border-[#D4B475]"
                />
                <p className="mt-1.5 text-[11px] text-[#FAF7F2]/55">
                  Example: 919876543210. Updating this immediately updates every WhatsApp order link across the site.
                </p>
              </div>

              <dl className="mt-6 pt-6 border-t border-[#FAF7F2]/15 space-y-3 text-xs sm:text-sm text-[#FAF7F2]/80">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[#FAF7F2]/50 text-xs">WhatsApp Concierge</dt>
                    <dd className="tabular-nums">{whatsappNumber}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[#FAF7F2]/50 text-xs">Email Placeholder</dt>
                    <dd>{BRAND_CONFIG.contactEmailPlaceholder}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[#FAF7F2]/50 text-xs">Atelier Location</dt>
                    <dd>{BRAND_CONFIG.studioLocationPlaceholder}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Matte Black Footer */}
      <footer className="bg-[#141413] text-[#FAF7F2] border-t border-[#FAF7F2]/10 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F2]/12">
            <div className="md:col-span-4">
              <EkNaamLogo variant="light" size="md" />
              <p className="mt-4 text-sm text-[#FAF7F2]/70 leading-relaxed max-w-sm">
                Luxury Indian incense sticks, premium chandan dhoop, handmade masala agarbatti, herbal dhoop batti, and ceremonial gift boxes crafted in India.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B475] mb-4">
                Signature Creations
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#FAF7F2]/75">
                {PRODUCTS.slice(0, 8).map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProductBySlug(p.slug)}
                      className="text-left hover:text-[#D4B475] transition-colors cursor-pointer"
                    >
                      {p.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B475] mb-4">
                Navigate EK NAAM
              </h3>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#FAF7F2]/75">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Shop All', id: 'shop' },
                  { label: 'Collections', id: 'collections' },
                  { label: 'Best Sellers', id: 'best-sellers' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Our Craft', id: 'craft' },
                  { label: 'Ingredients', id: 'ingredients' },
                  { label: 'FAQ', id: 'faq' },
                ].map((nav) => (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(nav.id);
                      }}
                      className="hover:text-[#D4B475] transition-colors"
                    >
                      {nav.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
            <p>© {new Date().getFullYear()} EK NAAM. Luxury Indian Incense &amp; Artisanal Dhoop.</p>
            <p>{BRAND_CONFIG.hoursPlaceholder}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
