// Dans les scripts, chaque texte est écrit dans les deux langues, côte à côte.
// La langue est lue une seule fois : un navigateur qui traduit la page change ensuite <html lang>.
const ANGLAIS = document.documentElement.lang === 'en';
const T = (fr, en) => (ANGLAIS ? en : fr);
