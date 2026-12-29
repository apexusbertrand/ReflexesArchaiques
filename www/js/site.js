// Menu du téléphone, changement de langue, barre du bas, bouton WhatsApp, formulaire de contact et année du pied de page.

(() => {
  const bouton = document.querySelector('.menu-bouton');
  const ouvrir = (oui) => bouton.setAttribute('aria-expanded', String(oui));
  const ouvert = () => bouton.getAttribute('aria-expanded') === 'true';
  bouton.addEventListener('click', () => ouvrir(!ouvert()));
  document.addEventListener('click', (e) => { if (!bouton.contains(e.target)) ouvrir(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ouvert()) { ouvrir(false); bouton.focus(); }
  });
})();

// FR / EN : l'autre version s'ouvre à la rubrique en cours de lecture.
document.querySelector('.langue').addEventListener('click', (e) => {
  const lue = [...document.querySelectorAll('section[id]')].filter((s) => s.getBoundingClientRect().top < innerHeight / 2).at(-1);
  e.currentTarget.hash = lue ? lue.id : '';
});

(() => {
  const barre = document.querySelector('.barre');
  const aLecran = new Set();
  const guetteur = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => (e.isIntersecting ? aLecran.add(e.target) : aLecran.delete(e.target)));
    barre.classList.toggle('cachee', aLecran.size > 0);
  });
  document.querySelectorAll('.accueil .actions, #reservation, #contact, .pied').forEach((e) => guetteur.observe(e));
})();

(() => {
  const form = document.getElementById('formulaire-contact');
  const bouton = form.querySelector('button');
  const retour = form.querySelector('.retour');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    retour.textContent = '';
    const valeurs = valeursValides(form);
    if (!valeurs) return;
    bouton.disabled = true;
    retour.textContent = T('Envoi en cours...', 'Sending...');
    const { ok } = await Serveur.appeler('message', valeurs);
    bouton.disabled = false;
    if (ok) {
      retour.textContent = T('Merci pour votre envoi !', 'Thank you for your message!');
      form.reset();
      return;
    }
    // Rien n'est perdu : la messagerie du visiteur s'ouvre avec le message déjà rédigé.
    const { email } = CONFIG.cabinet;
    const adresse = `mailto:${email}?subject=${encodeURIComponent(valeurs.objet || T('Message depuis le site', 'Message from the website'))}&body=${encodeURIComponent(valeurs.message.replaceAll('\n', '\r\n'))}`;
    retour.replaceChildren(`${T('Le message n’est pas parti.', 'Your message was not sent.')} `, el('a', { href: adresse, texte: T('L’envoyer depuis ma messagerie', 'Send it from my email app') }));
  });
})();

// WhatsApp : seulement sur téléphone et tablette. Certains Samsung à stylet se disent « souris », d'où le nom de l'appareil en plus.
document.getElementById('whatsapp').hidden = !(matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad/.test(navigator.userAgent));

document.getElementById('annee').textContent = new Date().getFullYear();
