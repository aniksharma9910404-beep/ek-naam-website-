import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/brandConfig';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappNumber }) => {
  const href = buildWhatsAppUrl(
    whatsappNumber,
    'Namaste EK NAAM Concierge, I would like to enquire about your luxury incense and dhoop collections.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#141413] text-[#FAF7F2] border border-[#B8924A]/60 shadow-lg hover:bg-[#8C6B2E] hover:border-[#8C6B2E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
    >
      <MessageCircle className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
      <span className="text-xs font-medium whitespace-nowrap">WhatsApp Order</span>
    </a>
  );
};
