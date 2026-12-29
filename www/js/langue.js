// Langue de la page, lue dans <html lang>. Dans les scripts, chaque texte est écrit dans les deux langues, côte à côte.
const T = (fr, en) => (document.documentElement.lang === 'en' ? en : fr);
