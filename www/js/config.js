// Tous les réglages du site sont ici. T(français, anglais) : voir langue.js.
const CONFIG = {
  // Repris aussi dans index.html (en-tête, contact, boutons SMS et WhatsApp) et dans outils/anglais.cjs : changer partout.
  cabinet: {
    praticienne: 'Audrey Marat',
    adresse: 'Corpus santé, 7 place Edmond Desailloud, Chamonix',
    telephone: T('06 64 67 95 02', '+33 6 64 67 95 02'),
    email: 'chamonix@reflexesarchaiques.org',
    itineraire: 'https://www.google.com/maps/search/?api=1&query=Corpus+Sant%C3%A9%2C+7+place+Edmond+Desailloud%2C+74400+Chamonix-Mont-Blanc',
  },

  // Serveur : flux n8n « Site Réflexes archaïques, Agenda » et « Administration ». Les adresses des mails y sont réglées.
  serveur: 'https://apexus.app.n8n.cloud/webhook/reflexes-archaiques',

  // Assistant du chat (flux n8n « Site Réflexes archaïques, Agent Chat »). webhook vide : pas de chat.
  chat: {
    webhook: 'https://apexus.app.n8n.cloud/webhook/81451075-3328-4ed8-bbbf-ab98f2ef44ba/chat',
    version: '1.42.6', // version figée du widget @n8n/chat
    accueil: [
      T('Bonjour, je suis l’assistant du site. Posez-moi vos questions sur les réflexes archaïques. Je peux aussi vous aider à trouver un créneau ou à contacter Audrey Marat.',
        'Hello, I’m the site’s assistant. Ask me your questions about primitive reflexes. I can also help you find a time slot or contact Audrey Marat.'),
      T('Je suis un robot, je ne remplace pas un avis médical. Nos échanges sont gardés 30 jours, évitez d’y mettre des informations de santé.',
        'I’m a robot and no substitute for medical advice. Our conversation is kept for 30 days, so please avoid sharing health information.'),
    ],
  },

  // Un créneau démarre toutes les heures, quel que soit le rendez-vous.
  pasMinutes: 60,

  // Rendez-vous proposés au visiteur. Les noms et les prix sont aussi dans index.html, outils/anglais.cjs et serveur/flux-agenda.js (mails).
  rendezVous: [
    { id: 'bilan', nom: T('1ère rencontre, test de vos réflexes', 'First meeting, reflex assessment'), prix: T('75 €', '€75') },
    { id: 'suivi', nom: T('Suivi', 'Follow-up session'), prix: T('50 €', '€50') },
  ],

  // Administration : heures affichées et boutons d'ouverture rapide.
  journee: ['08:00', '20:00'],
  matin: ['09:00', '12:00'],
  apresMidi: ['14:00', '17:00'],
};
