import { business } from '../../lib/business';

export const faqPage = {
  seo: {
    title: 'Domande frequenti sul kitesurf al Lago di Como | Menabreva',
    description:
      'Quanto dura un corso di kitesurf per principianti? Quando c’è vento sul Lago di Como? Si può dormire da voi? Tutte le risposte sulla scuola Menabreva di Dorio.',
    ogImage: '/og/faq.jpg',
  },
  breadcrumb: 'FAQ',
  hero: {
    eyebrow: 'Domande frequenti',
    title: 'Domande frequenti',
    lead: 'Le risposte alle domande che ci fanno più spesso. Non trovi la tua? Scrivici su WhatsApp: rispondiamo in fretta.',
  },
  more: { title: 'Hai un’altra domanda?', text: 'Scrivici: ti rispondiamo noi, non un bot.' },
};

export const contatti = {
  seo: {
    title: 'Contatti e prenotazioni kitesurf a Dorio | Menabreva',
    description:
      'Prenota il tuo corso di kitesurf a Dorio, Lago di Como: WhatsApp e telefono +39 347 574 8386, menabreva@gmail.com. Aperti tutti i giorni 8–18.',
    ogImage: '/og/contatti.jpg',
  },
  breadcrumb: 'Contatti',
  hero: {
    eyebrow: 'Contatti e prenotazioni',
    title: 'Prenota o scrivici',
    lead: 'Il modo più veloce è WhatsApp. Se preferisci, chiamaci, mandaci una mail o compila il modulo: ti rispondiamo con disponibilità e consigli.',
  },
  channels: {
    whatsapp: { title: 'WhatsApp', text: 'Risposte rapide', value: business.phone.display },
    phone: { title: 'Telefono', text: 'Tutti i giorni 8–18', value: business.phone.display },
    email: { title: 'Email', text: 'Per richieste dettagliate', value: business.email },
  },
  form: {
    title: 'Richiesta di prenotazione',
    lead: 'Più dettagli ci dai, più precisa sarà la risposta. I campi con * sono obbligatori.',
    name: 'Nome e cognome',
    email: 'Email',
    phone: 'Telefono / WhatsApp',
    phoneHint: 'Facoltativo, se preferisci essere ricontattato su WhatsApp',
    interest: 'Cosa ti interessa',
    interests: [
      'Corso Entry Level (principianti)',
      'Corso Avanzato',
      'Corso Hydrofoil',
      'Kite House (alloggio)',
      'Noleggio attrezzatura',
      'Gruppo di amici',
      'Corso istruttori MSP',
      'Kite camp',
      'Altro',
    ],
    dates: 'Date indicative',
    datesPlaceholder: 'Es. dal 12 al 15 luglio',
    people: 'Quante persone',
    level: 'Il tuo livello',
    levels: ['Mai provato', 'Qualche lezione', 'Navigo in autonomia', 'Rider esperto'],
    message: 'Messaggio',
    messagePlaceholder: 'Raccontaci cosa cerchi, se ti serve un alloggio, domande…',
    privacy: 'Ho letto l’informativa privacy e acconsento al trattamento dei dati per ricevere una risposta.',
    privacyLink: 'informativa privacy',
    required: 'obbligatorio',
    submit: 'Invia la richiesta',
    sending: 'Invio in corso…',
    orWhatsapp: 'Oppure invia tutto su WhatsApp',
    success: 'Grazie! Abbiamo ricevuto la tua richiesta: ti rispondiamo il prima possibile.',
    error: 'Ops, l’invio non è riuscito. Riprova, oppure scrivici su WhatsApp o a ' + business.email + '.',
    invalid: 'Controlla i campi evidenziati: nome, email valida, messaggio e consenso privacy sono obbligatori.',
    noscript: 'Per inviare il modulo serve JavaScript. In alternativa scrivici a ' + business.email + ' o su WhatsApp.',
    subjectPrefix: 'Richiesta dal sito',
  },
  map: {
    title: 'Dove siamo',
    address: 'Via Azzurri d’Italia 1, 23824 Dorio (LC)',
    parking: 'Parcheggio gratuito di fronte alla struttura',
    hoursTitle: 'Orari',
    hours: 'Tutti i giorni, 8:00–18:00. Lezioni anche su appuntamento.',
    load: 'Mostra la mappa',
    loadNote: 'La mappa viene caricata da OpenStreetMap solo se la apri.',
    iframeTitle: 'Mappa: Menabreva a Dorio, Lago di Como',
    openMaps: 'Apri su Google Maps',
    directions: 'Indicazioni stradali',
  },
};

export const privacy = {
  seo: {
    title: 'Informativa privacy | Menabreva',
    description: 'Informativa sul trattamento dei dati personali del sito Menabreva, scuola di kitesurf a Dorio, Lago di Como.',
    ogImage: '/og/home.jpg',
  },
  breadcrumb: 'Privacy',
  title: 'Informativa privacy',
  updated: 'Ultimo aggiornamento: [[DATA]]',
  note: '[[TESTO DA FAR VERIFICARE A UN CONSULENTE PRIVACY PRIMA DELLA PUBBLICAZIONE]]',
  sections: [
    {
      title: 'Titolare del trattamento',
      text: [`${business.legalName} — ${business.address.street}, ${business.address.postalCode} ${business.address.locality} (${business.address.province}). Email: ${business.email}.`],
    },
    {
      title: 'Quali dati raccogliamo',
      text: [
        'Raccogliamo solo i dati che ci invii volontariamente tramite il modulo di contatto, WhatsApp, telefono o email: nome, indirizzo email, numero di telefono (facoltativo) e il contenuto del tuo messaggio.',
        'Questo sito non usa cookie di profilazione né strumenti di statistica di terze parti.',
      ],
    },
    {
      title: 'Perché li usiamo',
      text: ['Usiamo i tuoi dati esclusivamente per rispondere alle tue richieste e gestire l’eventuale prenotazione. La base giuridica è la tua richiesta e il consenso che esprimi inviando il modulo.'],
    },
    {
      title: 'Servizi di terze parti',
      text: [
        'Il modulo di contatto invia il messaggio tramite il servizio EmailJS, che lo inoltra alla nostra casella email.',
        'La mappa nella pagina Contatti è fornita da OpenStreetMap e viene caricata solo se scegli di aprirla. I link a WhatsApp, Google Maps, Instagram e Facebook portano a servizi esterni con le loro informative.',
      ],
    },
    {
      title: 'Per quanto tempo',
      text: ['Conserviamo i dati per il tempo necessario a gestire la tua richiesta. [[TEMPI DI CONSERVAZIONE DA CONFERMARE]]'],
    },
    {
      title: 'I tuoi diritti',
      text: [`Puoi chiedere in qualsiasi momento di accedere ai tuoi dati, correggerli o cancellarli scrivendo a ${business.email}. Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali.`],
    },
  ],
};

export const notFound = {
  seo: { title: 'Pagina non trovata | Menabreva', description: 'La pagina che cerchi non esiste o è stata spostata.' },
  eyebrow: 'Errore 404',
  title: 'Questa pagina è finita sottovento.',
  text: 'Il link potrebbe essere vecchio o sbagliato. Nessun problema: riprendiamo il bordo da qui.',
  home: 'Torna alla home',
  links: 'Oppure vai a',
};
