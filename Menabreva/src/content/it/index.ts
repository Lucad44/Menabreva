import { ui } from './ui';
import { alt } from './media';
import { courses, courseIncluded } from './courses';
import { faq } from './faq';
import { home } from './home';
import { corsi } from './corsi';
import { kiteHouse } from './kiteHouse';
import { cucina } from './cucina';
import { spot } from './spot';
import { chiSiamo } from './chiSiamo';
import { istruttore } from './istruttore';
import { camp } from './camp';
import { faqPage, contatti, privacy, notFound } from './misc';

/** All Italian copy. Other languages must export an object of the same shape (type Content). */
const it = {
  ui, alt, courses, courseIncluded, faq,
  home, corsi, kiteHouse, cucina, spot, chiSiamo, istruttore, camp, faqPage, contatti, privacy, notFound,
};

export default it;
