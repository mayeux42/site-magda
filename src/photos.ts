// Photographies libres de droits (Wikimedia Commons, Flickr), avec leur crédit obligatoire.
// À remplacer idéalement par des photos prises par Magda lors de ses sorties.
// Fournies par le client, sans crédit ici : marche-bayonne.jpg, domicile-salon.jpg, promenade-coucher.jpg
// (vérifier que leur utilisation est autorisée avant la mise en ligne).
import promenadeCoucher from './assets/photos/promenade-coucher.jpg';
import marcheBayonne from './assets/photos/marche-bayonne.jpg';
import museeBasque from './assets/photos/musee-basque.jpg';
import panierLegumes from './assets/photos/panier-legumes.jpg';
import domicileSalon from './assets/photos/domicile-salon.jpg';
import angletChambreAmour from './assets/photos/anglet-chambre-amour.jpg';

export const photos = {
  promenadeCoucher,
  marcheBayonne,
  museeBasque,
  panierLegumes,
  domicileSalon,
  angletChambreAmour,
};

export const photoCredits = [
  {
    subject: 'Une salle du Musée basque',
    title: 'Musée Basque, salle des jeux',
    author: 'Léna',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    page: 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Basque,_salle_des_jeux.jpg',
  },
  {
    subject: 'Un panier de légumes',
    title: 'Basket with vegetables 2017 G1',
    author: 'George Chernilevsky',
    license: 'domaine public',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/deed.fr',
    page: 'https://commons.wikimedia.org/wiki/File:Basket_with_vegetables_2017_G1.jpg',
  },
  {
    subject: 'La Chambre d’Amour, à Anglet',
    title: "Anglet chambre d'amour",
    author: 'TONIODELBARRIO6464',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    page: 'https://commons.wikimedia.org/wiki/File:Anglet_chambre_d%27amour.jpg',
  },
  {
    subject: 'Le dessin des deux mains (couleurs modifiées)',
    title: 'Handshake',
    author: 'EmojiOne',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    page: 'https://icon-sets.iconify.design/emojione/handshake/',
  },
];
