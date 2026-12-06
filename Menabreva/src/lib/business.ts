/**
 * Facts about the business — language independent, single source of truth.
 * Everything here comes from the previous website. Values marked [[...]] are unknown
 * and must be confirmed before going live (see PLACEHOLDERS.md).
 */
export const business = {
  name: 'Menabreva',
  fullName: 'Menabreva Kitesurf Dorio',
  legalName: '[[RAGIONE SOCIALE E P. IVA DA CONFERMARE]]',
  phone: { href: 'tel:+393475748386', display: '+39 347 574 8386', e164: '+393475748386' },
  whatsapp: '393475748386',
  email: 'menabreva@gmail.com',
  address: {
    street: 'Via Azzurri d’Italia 1',
    postalCode: '23824',
    locality: 'Dorio',
    province: 'LC',
    region: 'Lombardia',
    country: 'IT',
  },
  // Approximate coordinates from the previous site's map pin — verify on Google Maps.
  geo: { lat: 46.1, lng: 9.317 },
  mapsUrl: 'https://maps.app.goo.gl/RauA7tAwagsb8Mkm6',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Via+Azzurri+d%27Italia+1,+23824+Dorio+LC',
  osmEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=9.307%2C46.090%2C9.327%2C46.110&layer=mapnik&marker=46.100%2C9.317',
  // Opening hours from the previous site: every day 8:00–18:00 (season not specified).
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '08:00', closes: '18:00' },
  social: {
    instagram: { url: 'https://www.instagram.com/menabreva_kite/', handle: '@menabreva_kite' },
    facebook: { url: 'https://www.facebook.com/people/MenaBreva/100057218390044/', handle: 'MenaBreva' },
  },
  partner: { name: 'SysTech' },
  /** EmailJS (browser-side e-mail sending, keys from the previous site). Public key is meant to be public. */
  emailjs: { publicKey: 'Eulcy4XJ_w7LMiTe3', serviceId: 'service_2p9h9uq', templateId: 'template_d04x2qe' },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
