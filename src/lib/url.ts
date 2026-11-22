// Préfixe les chemins internes avec la base du site ('/' en production,
// '/site-magda/' pour l'aperçu sur GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
