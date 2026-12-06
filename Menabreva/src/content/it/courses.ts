import type { ImageKey } from '../../lib/images';

export interface Course {
  id: string;
  name: string;
  short: string;
  level: string;
  duration: string;
  /** ISO 8601 duration for structured data, only when the duration is exact. */
  isoDuration?: string;
  /** Price in EUR. null = not known yet → shows the placeholder and no Offer in JSON-LD. */
  price: number | null;
  priceNote?: string;
  forWho: string;
  description: string;
  program: string[];
  image: ImageKey;
  imagePosition?: string;
}

/** Course data from the previous website (programmes and durations). Prices are unknown. */
export const courses: Course[] = [
  {
    id: 'entry-level',
    name: 'Corso Entry Level',
    short: 'Il primo passo: da zero alle prime planate.',
    level: 'Principianti, nessuna esperienza richiesta',
    duration: '3 giorni',
    isoDuration: 'P3D',
    price: null,
    forWho:
      'Per chi non ha mai fatto kitesurf, o ci ha provato una volta e vuole ripartire con il piede giusto.',
    description:
      'Tre giorni per capire come funziona il vento, imparare a gestire il kite in sicurezza e arrivare in acqua con la tavola. Si parte dalla spiaggia, si finisce sul lago.',
    program: [
      'Introduzione all’attrezzatura e alla sicurezza',
      'Controllo del kite',
      'Tecniche di movimento del corpo in acqua',
      'Prime uscite in acqua con la tavola',
    ],
    image: 'principiante',
    imagePosition: '50% 35%',
  },
  {
    id: 'avanzato',
    name: 'Corso Avanzato',
    short: 'Salti, manovre e tecnica: il salto di livello.',
    level: 'Rider che navigano già in autonomia',
    duration: '7 giorni',
    isoDuration: 'P7D',
    price: null,
    forWho: 'Per chi va già di bolina e vuole iniziare a staccarsi dall’acqua, o prepararsi a una gara.',
    description:
      'Una settimana di coaching mirato per portare la tua navigazione al livello successivo, con lavoro tecnico in acqua ogni giorno.',
    program: [
      'Salti con la tavola e manovre aeree',
      'Tecnica di conduzione sull’onda',
      'Preparazione alla competizione',
    ],
    image: 'avanzato',
    imagePosition: '55% 40%',
  },
  {
    id: 'hydrofoil',
    name: 'Corso Hydrofoil',
    short: 'Volare sull’acqua: la frontiera del kite.',
    level: 'Rider con buone basi di kitesurf',
    duration: '2–3 giorni',
    price: null,
    forWho: 'Per chi vuole provare il foil e scoprire che con poco vento si vola lo stesso.',
    description:
      'Con il foil la tavola si solleva sopra l’acqua: meno attrito, più velocità, una sensazione tutta nuova. Ti accompagniamo passo per passo, con la sicurezza al primo posto.',
    program: [
      'Introduzione all’attrezzatura per hydrofoil',
      'Equilibrio e fondamentali',
      'Sicurezza specifica per il foil',
      'Tecniche avanzate di hydrofoil',
    ],
    image: 'hydrofoil',
    imagePosition: '50% 40%',
  },
];

/** Shared course facts (from the previous site). */
export const courseIncluded = [
  'Attrezzatura inclusa, sempre manutenuta e aggiornata',
  'Gruppi ridotti, per seguirti da vicino',
  'Spot scelto ogni giorno in base al vento',
];
