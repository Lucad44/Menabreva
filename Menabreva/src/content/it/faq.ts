export interface FaqItem {
  q: string;
  a: string;
  /** Show this question on the home page too */
  home?: boolean;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

/** Answers use only facts from the previous site; anything not confirmed is handled “on request”. */
export const faq: FaqGroup[] = [
  {
    title: 'I corsi',
    items: [
      {
        q: 'Posso imparare il kitesurf partendo da zero?',
        a: 'Sì. Il Corso Entry Level è pensato proprio per chi non ha nessuna esperienza: si parte dalla sicurezza e dal controllo del kite e si arriva alle prime uscite in acqua con la tavola.',
        home: true,
      },
      {
        q: 'Quanto dura un corso di kitesurf per principianti?',
        a: 'Il Corso Entry Level dura 3 giorni. Ognuno ha i suoi tempi: alla fine del corso decidiamo insieme come proseguire, in base a come ti sei trovato in acqua.',
        home: true,
      },
      {
        q: 'L’attrezzatura è inclusa?',
        a: 'Sì, nei corsi l’attrezzatura è inclusa: materiale manutenuto e aggiornato. Per muta e casco scrivici prima di partire: ti diciamo cosa portare.',
        home: true,
      },
      {
        q: 'Quanto costa un corso di kitesurf?',
        a: 'Il prezzo dipende dal corso, dalla durata e dal periodo. Scrivici le date e il tuo livello: ti mandiamo il prezzo esatto e la disponibilità.',
        home: true,
      },
      {
        q: 'Le lezioni sono di gruppo o individuali?',
        a: 'Lavoriamo in gruppi ridotti, per avere sempre l’istruttore vicino. Preferisci lezioni individuali? Chiedicelo e valutiamo insieme date e modalità.',
      },
      {
        q: 'C’è un’età minima per fare il corso?',
        a: 'Ti serve stare a tuo agio in acqua e saper nuotare. Per l’età minima e per i casi particolari scrivici: valutiamo insieme, caso per caso.',
      },
    ],
  },
  {
    title: 'Lo spot e il vento',
    items: [
      {
        q: 'Quando c’è vento sul Lago di Como?',
        a: 'Nelle giornate di bel tempo, soprattutto dalla primavera alla fine dell’estate, nel pomeriggio entra la Breva: un vento termico che risale il lago da sud. Al mattino presto può soffiare il Tivano, da nord. Ogni giorno scegliamo lo spot in base alle condizioni.',
        home: true,
      },
      {
        q: 'Cosa succede se non c’è vento?',
        a: 'Il vento lo controlliamo ogni giorno e, se serve, ci spostiamo dove soffia meglio. Se proprio non entra, ti avvisiamo e troviamo insieme la soluzione migliore per riorganizzare le lezioni.',
      },
      {
        q: 'Dove si trova la scuola?',
        a: 'Siamo a Dorio (LC), sulla sponda orientale dell’Alto Lago di Como, tra Dervio e Colico. L’indirizzo è Via Azzurri d’Italia 1, con parcheggio gratuito proprio di fronte.',
      },
    ],
  },
  {
    title: 'Dormire e mangiare',
    items: [
      {
        q: 'Si può dormire da voi?',
        a: 'Sì, nella nostra Kite House: dalla porta all’acqua ci vogliono meno di due minuti. Ci sono camere comode, spazi comuni, deposito per l’attrezzatura, spogliatoi e parcheggio gratuito.',
        home: true,
      },
      {
        q: 'Sono previsti i pasti?',
        a: 'Puoi partire con una colazione energetica e chiudere la giornata con una cena preparata con ingredienti locali freschi. Se preferisci, c’è una cucina attrezzata dove prepararti da mangiare. Come funzionano i pasti durante il tuo soggiorno te lo diciamo quando prenoti.',
      },
    ],
  },
  {
    title: 'Prenotazioni',
    items: [
      {
        q: 'Come si prenota?',
        a: 'Il modo più veloce è WhatsApp al +39 347 574 8386: rispondiamo in fretta. Puoi anche chiamarci, scrivere a menabreva@gmail.com o compilare il modulo nella pagina Contatti. Siamo raggiungibili tutti i giorni dalle 8 alle 18.',
      },
      {
        q: 'Posso venire con un gruppo di amici?',
        a: 'Certo, anzi: è il modo più bello di vivere il lago. Scrivici le date e quanti siete, e organizziamo lezioni e alloggio insieme. Ti prepariamo una proposta su misura.',
      },
    ],
  },
];
