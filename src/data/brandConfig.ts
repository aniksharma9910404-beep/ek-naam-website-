export const BRAND_CONFIG = {
  brandName: 'EK NAAM',
  tagline: 'Sacred Indian Incense & Artisanal Dhoop',
  // Replace with your active WhatsApp number including country code (e.g., 919876543210)
  defaultWhatsAppNumber: '91XXXXXXXXXX',
  contactEmailPlaceholder: '[concierge@eknaam-atelier.example]',
  studioLocationPlaceholder: '[Atelier & Dhoop Manufacturing Studio, India — Editable Address]',
  hoursPlaceholder: '[Mon – Sat · 10:00 AM – 7:00 PM IST]',
  instagramPlaceholder: '@eknaam.fragrances',
} as const;

export function sanitizeWhatsAppNumber(raw: string): string {
  const cleaned = raw.replace(/[^0-9A-Za-z]/g, '');
  return cleaned.length > 0 ? cleaned : BRAND_CONFIG.defaultWhatsAppNumber;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const target = sanitizeWhatsAppNumber(phoneNumber);
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryMessage(params: {
  productName: string;
  variantLabel: string;
  quantity: number;
  customerNote?: string;
}): string {
  const lines = [
    `Namaste EK NAAM Concierge,`,
    ``,
    `I would like to enquire / place an order for:`,
    `• Product: ${params.productName}`,
    `• Pack / Variant: ${params.variantLabel}`,
    `• Quantity: ${params.quantity}`,
  ];

  if (params.customerNote && params.customerNote.trim().length > 0) {
    lines.push(`• Note: ${params.customerNote.trim()}`);
  }

  lines.push(``, `Please share availability, pricing, and delivery details.`);
  return lines.join('\n');
}
