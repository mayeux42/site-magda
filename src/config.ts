// Toutes les informations modifiables du site sont centralisées ici.
// Les valeurs marquées « À COMPLÉTER » doivent être renseignées avant la mise en ligne.

export const site = {
  name: 'Magda — Accompagnement au bien vieillir',
  shortName: 'Magda',
  title: 'Accompagnement seniors à Bayonne, Ondres et Capbreton | Magda',
  description:
    "Magda accompagne les seniors autonomes à Bayonne, Ondres et Capbreton : promenades, marché, musée, cuisine, répit des aidants. Règlement CESU, 50 % de crédit d'impôt.",
  cities: ['Bayonne', 'Ondres', 'Capbreton'],
};

export const contact = {
  phoneDisplay: '06 63 86 54 67',
  phoneHref: 'tel:+33663865467',
  phoneIntl: '+33663865467',
  // Laisser vide pour masquer le lien e-mail.
  email: '', // À COMPLÉTER, ex. 'magda@exemple.fr'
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
  fullName: 'Magda NOM', // À COMPLÉTER : prénom et nom
  status: 'Entrepreneur individuel (micro-entreprise)', // À COMPLÉTER / vérifier
  siret: '000 000 000 00000', // À COMPLÉTER
  address: 'Adresse professionnelle, 40530 Ondres', // À COMPLÉTER
  sapDeclaration: '', // À COMPLÉTER : n° de déclaration Services à la personne (SAP), si obtenu
  host: {
    name: 'Netlify, Inc.', // ou Cloudflare, Inc. selon l'hébergeur retenu
    address: '512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis',
    website: 'https://www.netlify.com',
  },
};
