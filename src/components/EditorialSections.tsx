import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COLLECTION_HOUSES, CategorySlug, Product } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/brandConfig';
import { ResilientImage } from './ResilientImage';
import { ProductCard } from './ProductCard';

interface EditorialSectionsProps {
  bestSellers: Product[];
  newArrivals: Product[];
  whatsappNumber: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onSelectCollectionCategory: (cat: CategorySlug) => void;
}

const CRAFT_STAGES = [
  {
    index: '01',
    title: 'Botanical & Resin Selection',
    detail:
      'Sourcing fragrant heartwood powders, sun-dried blossoms, wild roots, and natural tree resins selected for clean aromatic clarity.',
  },
  {
    index: '02',
    title: 'Stone Milling & Kneading',
    detail:
      'Dry botanicals are milled and patiently kneaded with traditional aromatic binders into a supple, fragrant dough.',
  },
  {
    index: '03',
    title: 'Hand-Rolling & Cone Shaping',
    detail:
      'Artisans hand-roll masala incense sticks onto fine bamboo splints and sculpt dense bamboo-free dhoop batti and cones.',
  },
  {
    index: '04',
    title: 'Slow Shade Curing & Sealing',
    detail:
      'Every batch rests away from harsh sunlight to mature evenly before sealing inside airtight jars and lined coffrets.',
  },
];

const OLFACTORY_NOTES = [
  {
    id: 'chandan',
    title: 'Chandan & Mysore Sandalwood',
    origin: 'Sacred Heartwood Profile',
    character: 'Creamy, warm, meditative, quietly woody',
    ritualPairing: 'Morning prayer, pranayama, and contemplative study spaces',
    placeholderNote: '[Exact Sandalwood Percentage & Origin Batch — Editable Placeholder]',
  },
  {
    id: 'mogra',
    title: 'Mogra Jasmine',
    origin: 'Night-Blooming Floral Profile',
    character: 'Dewy, luminous, soft white petals after dusk',
    ritualPairing: 'Evening sandhya, courtyard hospitality, and restful unwinding',
    placeholderNote: '[Exact Floral Oil & Botanical Ratio — Editable Placeholder]',
  },
  {
    id: 'gulab',
    title: 'Damask Gulab Rose',
    origin: 'Ceremonial Petal Profile',
    character: 'Velvety crimson rose, warm honeyed depth, subtle resin',
    ritualPairing: 'Festive offerings, welcoming guests, and refined home scenting',
    placeholderNote: '[Exact Rose Botanical Composition — Editable Placeholder]',
  },
  {
    id: 'herbal',
    title: 'Herbal Roots & Temple Resins',
    origin: 'Botanical Apothecary Profile',
    character: 'Crisp forest herbs, earthy vetiver, warm spiced masala',
    ritualPairing: 'Space cleansing, yoga studios, and grounding daily resets',
    placeholderNote: '[Full Herbal Blend & Net Weight — Editable Placeholder]',
  },
];

const WHY_PILLARS = [
  {
    title: 'Rooted in Indian Craftsmanship',
    body: 'Small-batch hand-rolling and traditional dhoop shaping honoring centuries of Indian incense heritage.',
  },
  {
    title: 'Architectural Luxury Presentation',
    body: 'Ivory, matte black, and brushed antique gold vessels crafted to sit gracefully in contemporary interiors.',
  },
  {
    title: 'Direct Concierge Ordering',
    body: 'No automated checkout friction—confirm pack sizes, gifting requests, and dispatch directly on WhatsApp.',
  },
  {
    title: 'Bespoke Gifting & Bulk Supply',
    body: 'Thoughtful coffrets for weddings, Diwali hampers, boutique hotels, and direct manufacturer enquiries across India.',
  },
];

export const EditorialSections: React.FC<EditorialSectionsProps> = ({
  bestSellers,
  newArrivals,
  whatsappNumber,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onSelectCollectionCategory,
}) => {
  const [activeNoteId, setActiveNoteId] = useState(OLFACTORY_NOTES[0].id);
  const activeNote =
    OLFACTORY_NOTES.find((n) => n.id === activeNoteId) ?? OLFACTORY_NOTES[0];

  const manufacturerWhatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Namaste EK NAAM Concierge,\n\nI would like to enquire about bulk / wholesale or bespoke gifting orders from EK NAAM.'
  );

  return (
    <>
      {/* 4. Premium Collections */}
      <section id="collections" className="py-16 lg:py-24 bg-[#F1ECE1] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
              Curated Fragrance Houses
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] text-balance">
              Premium Collections
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#141413]/75 leading-relaxed">
              Explore four distinct olfactory worlds spanning Chandan Dhoop, temple florals, hand-rolled masala incense sticks, and collector jars.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLECTION_HOUSES.map((house) => (
              <button
                key={house.id}
                type="button"
                onClick={() => onSelectCollectionCategory(house.targetCategory)}
                className="group text-left bg-[#FAF7F2] border border-[#141413]/10 hover:border-[#8C6B2E] transition-all duration-200 hover:-translate-y-0.5 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E5DDD0]">
                  <ResilientImage
                    src={house.image}
                    alt={house.imageAlt}
                    fallbackTitle={house.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#8C6B2E] font-medium mb-1.5">{house.kicker}</p>
                    <h3 className="font-display text-2xl font-medium text-[#141413] leading-snug">
                      {house.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#141413]/70 leading-relaxed">
                      {house.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] group-hover:text-[#8C6B2E] transition-colors">
                    <span>View Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Best Sellers */}
      <section id="best-sellers" className="py-16 lg:py-24 bg-[#FAF7F2] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                Patron Favourites
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] text-balance">
                Best Sellers
              </h2>
            </div>
            <p className="text-sm text-[#141413]/70 max-w-md">
              Our most requested Chandan Dhoop, Mysore Sandalwood, Gulab, and handmade masala incense sticks across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section id="new-arrivals" className="py-16 lg:py-24 bg-[#F1ECE1]/70 border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                Recent Atelier Releases
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] text-balance">
                New Arrivals
              </h2>
            </div>
            <p className="text-sm text-[#141413]/70 max-w-md">
              Introducing Mogra Dhoop cylinders, wild Herbal Dhoop Batti, and reusable matte obsidian apothecary jars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {newArrivals.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={whatsappNumber}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. About EK NAAM (Emotional Brand Story) */}
      <section id="about" className="py-16 lg:py-24 bg-[#FAF7F2] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto min-h-[340px] bg-[#F1ECE1] overflow-hidden border border-[#141413]/10">
              <ResilientImage
                src="/src/assets/images/eknaam_hero_incense_1797072453300.jpg"
                alt="EK NAAM sacred incense ritual in sunlit Indian courtyard"
                objectPosition="32% 55%"
                fallbackTitle="About EK NAAM"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                The Philosophy of One Sacred Name
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] leading-tight text-balance">
                Devotion Translated Into Quiet Architecture
              </h2>
              <p className="mt-5 text-base text-[#141413]/80 leading-relaxed">
                In Indian tradition, lighting dhoop or an incense stick marks the threshold between haste and stillness. <strong className="font-semibold text-[#141413]">EK NAAM</strong>—literally “One Name”—was conceived to honour that singular daily pause with fragrances worthy of both sacred altars and modern living sanctuaries.
              </p>
              <p className="mt-4 text-base text-[#141413]/75 leading-relaxed">
                From velvety Chandan Dhoop and Mysore Sandalwood to luminous Mogra, crimson Gulab, and handmade masala incense sticks, every creation balances reverence for Indian craft with disciplined, unhurried minimalism.
              </p>

              <div className="mt-8 pt-6 border-t border-[#141413]/10 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-display text-2xl font-medium text-[#141413]">Small-Batch</p>
                  <p className="text-xs text-[#141413]/65 mt-1">
                    Carefully rolled, cured, and inspected by hand
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-medium text-[#141413]">Made in India</p>
                  <p className="text-xs text-[#141413]/65 mt-1">
                    Rooted in timeless temple and apothecary traditions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Craft & Manufacturing (Matte Black Luxury Contrast Band) */}
      <section id="craft" className="py-16 lg:py-24 bg-[#141413] text-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#FAF7F2]/12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4B475] mb-3">
                Dhoop Manufacturer India · Artisanal Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#FAF7F2] text-balance">
                Our Craft &amp; Manufacturing
              </h2>
            </div>
            <a
              href={manufacturerWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#D4B475]/50 text-[#D4B475] text-xs sm:text-sm font-medium hover:bg-[#D4B475] hover:text-[#141413] transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Wholesale &amp; Bulk Enquiry</span>
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CRAFT_STAGES.map((stage) => (
              <div key={stage.index} className="pt-4 border-t border-[#D4B475]/35">
                <span className="font-display text-3xl font-medium text-[#D4B475] tabular-nums">
                  {stage.index}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#FAF7F2]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#FAF7F2]/75 leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Ingredients & Fragrance */}
      <section id="ingredients" className="py-16 lg:py-24 bg-[#F1ECE1] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
                Botanical Library
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] text-balance">
                Ingredients &amp; Fragrance
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#141413]/75 leading-relaxed">
                Select an olfactory family to explore how EK NAAM pairs woods, temple blossoms, and wild herbs. Specific ingredient weights and batch details remain editable placeholders until final formulation sheets are published.
              </p>

              <div className="mt-8 flex flex-col divide-y divide-[#141413]/12 border-y border-[#141413]/12">
                {OLFACTORY_NOTES.map((note) => {
                  const active = note.id === activeNote.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setActiveNoteId(note.id)}
                      className={`py-4 px-2 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        active ? 'text-[#141413] font-semibold' : 'text-[#141413]/65 hover:text-[#141413]'
                      }`}
                    >
                      <span className="font-display text-xl sm:text-2xl">{note.title}</span>
                      <span className="text-xs text-[#8C6B2E] shrink-0">
                        {active ? 'Selected' : 'Explore'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#141413]/10 p-6 sm:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-square overflow-hidden bg-[#E5DDD0]">
                  <ResilientImage
                    src="/src/assets/images/eknaam_masala_incense_sticks_1797072455111.jpg"
                    alt="Natural spices, cardamom, resin grains and hand-rolled masala incense"
                    objectPosition="72% 65%"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <p className="text-xs text-[#8C6B2E] font-medium mb-1">{activeNote.origin}</p>
                  <h3 className="font-display text-3xl font-medium text-[#141413]">
                    {activeNote.title}
                  </h3>

                  <dl className="mt-6 space-y-4 text-sm border-t border-[#141413]/10 pt-5">
                    <div>
                      <dt className="text-xs font-semibold text-[#141413]/55">Aromatic Character</dt>
                      <dd className="mt-1 text-[#141413]">{activeNote.character}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#141413]/55">Ideal Ritual</dt>
                      <dd className="mt-1 text-[#141413]">{activeNote.ritualPairing}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#141413]/55">Formulation Sheet</dt>
                      <dd className="mt-1 text-xs text-[#8C6B2E]">{activeNote.placeholderNote}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why Choose EK NAAM */}
      <section id="why-ek-naam" className="py-16 lg:py-24 bg-[#FAF7F2] border-t border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8C6B2E] mb-3">
              The EK NAAM Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#141413] text-balance">
              Why Choose EK NAAM
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#141413]/10">
            {WHY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 sm:p-8 border-r border-b border-[#141413]/10 bg-[#FAF7F2]"
              >
                <h3 className="font-display text-2xl font-medium text-[#141413] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#141413]/75 leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
