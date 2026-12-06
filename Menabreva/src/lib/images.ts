/** Image registry: one key per photo. Alt texts are localised in src/content/<locale>/media.ts */
import kiteBorgo from '../assets/images/kitesurf-lago-di-como-borgo-sul-lago.jpg';
import lagoMontagne from '../assets/images/lago-di-como-montagne-alto-lago.jpg';
import lagoVilla from '../assets/images/lago-di-como-villa-promontorio.jpg';
import kiteWindsurf from '../assets/images/kite-e-windsurf-sul-lago.jpg';
import kiteControluce from '../assets/images/kite-in-acqua-controluce.jpg';
import grigliata from '../assets/images/grigliata-terrazza-vista-lago.jpg';
import principiante from '../assets/images/principiante-kitesurf-prime-planate.jpg';
import avanzato from '../assets/images/salto-kitesurf-corso-avanzato.jpg';
import hydrofoil from '../assets/images/kitefoil-hydrofoil-lago-di-como.jpg';
import lezione from '../assets/images/lezione-kitesurf-allievi-in-acqua.jpg';
import istruttoreRadio from '../assets/images/istruttore-kitesurf-radio-salto.jpg';
import khIngresso from '../assets/images/kite-house-menabreva-ingresso.jpg';
import khLetti from '../assets/images/kite-house-camerata-letti.jpg';
import khRelax from '../assets/images/kite-house-zona-relax.jpg';
import campTramonto from '../assets/images/kite-camp-tarifa-tramonto.jpg';
import campVele from '../assets/images/kite-camp-tarifa-vele-in-spiaggia.jpg';
import campSaltoTramonto from '../assets/images/kite-camp-tarifa-salto-al-tramonto.jpg';
import campSalto from '../assets/images/kite-camp-tarifa-salto.jpg';
import campGruppo from '../assets/images/kite-camp-tarifa-in-gruppo.jpg';
import campTurchese from '../assets/images/kite-camp-tarifa-acqua-turchese.jpg';
import diploma from '../assets/images/diploma-istruttore-msp-italia-kiteboarding.png';
import systech from '../assets/images/partner-systech.jpg';
import logo from '../assets/images/logo-menabreva-kitesurf-dorio.png';

export const images = {
  kiteBorgo, lagoMontagne, lagoVilla, kiteWindsurf, kiteControluce, grigliata,
  principiante, avanzato, hydrofoil, lezione, istruttoreRadio,
  khIngresso, khLetti, khRelax,
  campTramonto, campVele, campSaltoTramonto, campSalto, campGruppo, campTurchese,
  diploma, systech, logo,
};

export type ImageKey = keyof typeof images;
