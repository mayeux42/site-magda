// Toutes les informations modifiables du site sont centralisées ici.
// Les valeurs marquées « À COMPLÉTER » doivent être renseignées avant la mise en ligne.

export const site = {
  name: 'Magda — Accompagnement au bien vieillir',
  shortName: 'Magda',
  title: 'Dame de compagnie pour seniors, d’Anglet à Capbreton (64, 40)',
  description:
    'Accompagnatrice pour personnes âgées au Pays basque et dans les Landes : sorties, courses, rendez-vous médicaux, cuisine, compagnie à domicile. CESU.',
  // Lu par les moteurs de recherche uniquement, pas affiché sur la page.
  cities: ['Anglet', 'Bayonne', 'Ondres', 'Capbreton'],
};

export const contact = {
  phoneDisplay: '06 63 86 54 67',
  phoneHref: 'tel:+33663865467',
  phoneIntl: '+33663865467',
  // Laisser vide pour masquer le lien e-mail.
  email: 'laharrague.magali@orange.fr',
};

// Formulaire de contact (optionnel). Créer un formulaire sur https://formspree.io
// puis coller ici son identifiant (ex. 'xyzabcd'). Laisser vide = pas de formulaire.
export const formspreeId = '';

// Photo de Magda : déposer le fichier dans public/images/ puis indiquer son chemin.
// Laisser vide pour afficher l'emplacement réservé.
export const photo = {
  src: '/images/magda.jpg',
  alt: 'Magda, accompagnatrice de seniors, souriante sous son chapeau de paille au bord de la mer',
};

export const legal = {
  fullName: 'Magali Laharrague',
  // Magda est salariée de ses clients (particuliers employeurs, CESU) : ni entreprise, ni SIRET.
  host: {
    name: 'GitHub, Inc. (GitHub Pages)', // à changer si le site déménage
    address: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    website: 'https://github.com',
  },
};
