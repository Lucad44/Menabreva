import type { RouteKey } from '../../i18n/routes';

/** Shared interface strings (navigation, buttons, footer, forms). */
export const ui = {
  skipLink: 'Vai al contenuto',
  brandTagline: 'Kitesurf · Lago di Como',
  homeLabel: 'Menabreva, torna alla home',

  nav: [
    { key: 'corsi', label: 'Corsi' },
    { key: 'kiteHouse', label: 'Kite House' },
    { key: 'cucina', label: 'Cucina' },
    { key: 'spot', label: 'Lo spot' },
    { key: 'chiSiamo', label: 'Chi siamo' },
    { key: 'camp', label: 'Camp' },
    { key: 'faq', label: 'FAQ' },
  ] as { key: RouteKey; label: string }[],

  menu: { open: 'Apri il menu', close: 'Chiudi il menu', title: 'Menu' },

  cta: {
    book: 'Prenota',
    bookLesson: 'Prenota la tua lezione',
    askAvailability: 'Chiedi disponibilità',
    whatsapp: 'WhatsApp',
    whatsappLong: 'Scrivici su WhatsApp',
    call: 'Chiama',
    callLong: 'Chiamaci',
    email: 'Scrivi una mail',
    discover: 'Scopri di più',
    allCourses: 'Tutti i corsi e i prezzi',
  },

  /** Pre-filled WhatsApp message */
  whatsappText: 'Ciao Menabreva! Vorrei informazioni su corsi e disponibilità.',

  mobileBar: { label: 'Contatti rapidi' },

  footer: {
    claim: 'Ci vediamo in acqua.',
    claimSub: 'Scuola di kitesurf, Kite House e buona tavola a Dorio, sull’Alto Lago di Como.',
    contactsTitle: 'Contatti',
    whereTitle: 'Dove siamo',
    hoursTitle: 'Orari',
    hoursText: 'Tutti i giorni, 8:00–18:00',
    hoursNote: 'Lezioni anche su appuntamento',
    exploreTitle: 'Esplora',
    followTitle: 'Seguici',
    partnerTitle: 'Il nostro partner',
    extraLinks: [
      { key: 'istruttore', label: 'Diventa istruttore' },
      { key: 'contatti', label: 'Contatti e prenotazioni' },
      { key: 'privacy', label: 'Privacy' },
    ] as { key: RouteKey; label: string }[],
    rights: 'Tutti i diritti riservati.',
    language: 'Sito in italiano',
    openMaps: 'Apri su Google Maps',
  },

  breadcrumbHome: 'Home',
  breadcrumbLabel: 'Percorso di navigazione',
  externalLink: '(si apre in una nuova scheda)',
  pricePlaceholder: '[[PREZZO DA CONFERMARE]]',
  priceFrom: 'da',
  duration: 'Durata',
  level: 'Livello',
  price: 'Prezzo',
};
