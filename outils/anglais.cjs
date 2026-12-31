// Fabrique www/en/index.html, la version anglaise, à partir de www/index.html et des traductions ci-dessous :
//   node outils/anglais.cjs
// Un texte français sans traduction, ou une traduction qui ne sert plus, arrête tout. Les textes des scripts sont dans www/js/, avec T(français, anglais).
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { dirname, join } = require('node:path');

const WWW = join(__dirname, '../www');
const SORTIE = join(WWW, 'en/index.html');
const TELEPHONE = '+33&nbsp;6&nbsp;64&nbsp;67&nbsp;95&nbsp;02';

// Un Chrome réglé en français traduit de lui-même les pages anglaises : le bouton EN semblait ne rien faire.
// On l'arrête pour qui lit le français, il a notre version. Les autres (allemand, italien...) gardent la traduction du navigateur.
const SANS_TRADUCTION = `<script>if (navigator.languages.some((l) => /^fr/i.test(l))) { document.documentElement.translate = false; document.head.insertAdjacentHTML('beforeend', '<meta name="google" content="notranslate">'); }</script>`;

// Texte français (espaces insécables écrites comme des espaces simples) : texte anglais.
const TRADUCTIONS = {
  // En-tête de la page et données pour Google
  'Réflexes archaïques à Chamonix, bilan et suivi | Audrey Marat': 'Primitive Reflexes in Chamonix, France | Audrey Marat, RMTi',
  'Bilan et suivi des réflexes archaïques à Chamonix, en Haute-Savoie, avec Audrey Marat, certifiée RMTi©. Enfants, adolescents et adultes. Réservez en ligne.': 'Primitive reflex assessment and follow-up in Chamonix, in the French Alps, with Audrey Marat, RMTi© certified. Children, teenagers and adults. Book online.',
  'Les réflexes archaïques à Chamonix': 'Primitive reflexes in Chamonix',
  'Bilan et suivi des réflexes archaïques à Chamonix, avec Audrey Marat, certifiée RMTi©.': 'Primitive reflex assessment and follow-up in Chamonix, with Audrey Marat, RMTi© certified.',

  // Menu
  'Aller au contenu': 'Skip to content',
  'Site en démonstration : Audrey Marat reçoit votre réservation, vérifiez avec elle avant de vous déplacer.': 'Demonstration site: Audrey Marat receives your booking, please check with her before you travel.',
  'Réflexes archaïques': 'Primitive reflexes',
  'Menu principal': 'Main menu',
  'Les réflexes': 'The reflexes',
  'Les situations': 'When to come',
  'Le suivi': 'Sessions',
  'Réserver': 'Book',

  // Accueil
  'Les réflexes archaïques à Chamonix.': 'Primitive reflexes in&nbsp;Chamonix.',
  'Venez découvrir votre plein potentiel en travaillant simplement vos réflexes.': 'Come and discover your full potential by simply working on your reflexes.',
  'Réserver un créneau': 'Book a time slot',
  'par SMS au 06 64 67 95 02': `Text ${TELEPHONE}`,
  ', certifiée RMTi© et membre de l’AFReM©.': ', RMTi© certified and member of AFReM©.',
  'Je consulte les samedis.': 'I see clients on Saturdays.',
  'Deux enfants jouent dans une prairie, au pied des montagnes': 'Two children playing in a meadow at the foot of the mountains',

  // Les réflexes
  'Qu’est ce qu’un réflexe ?': 'What is a reflex?',
  'Les réflexes sont des mouvements innés, spontanés et stéréotypés qui interviennent de manière involontaire suite à une stimulation sensorielle. Ils sont les premiers schémes moteurs inscrits dans notre cerveau. Ils sont indispensables à la lutte contre la gravité à la naissance, à la survie, à notre protection, pour se nourrir, pour se développer harmonieusement.': 'Reflexes are innate, spontaneous and stereotyped movements that occur involuntarily in response to sensory stimulation. They are the first motor patterns written into our brain. They are essential for coping with gravity at birth, for survival, for our protection, for feeding and for developing harmoniously.',
  'Il existe plusieurs types de réflexes :': 'There are several types of reflexes:',
  'Les réflexes intra-utérins :': 'Intrauterine reflexes:',
  'qui émergent et s’intègrent normalement in utero.': 'these normally emerge and integrate in utero.',
  'Les réflexes archaïques dits primitifs :': 'Archaic reflexes, known as primitive reflexes:',
  'Ils sont comme des programmes, ils restent présents toute notre vie et se réactivent si nécessaire pour nous protéger lors d’un choc émotionnel, d’un accident de la vie, du stress... Ils doivent s’intégrer et se transformer en réflexes de vie.': 'They work like programmes. They stay with us all our lives and are reactivated when needed to protect us during an emotional shock, a life event, stress... They need to integrate and turn into lifelong reflexes.',
  'Les réflexes transitionnels :': 'Transitional reflexes:',
  'Ils émergent après la naissance et se transforment en réflexes de vie, ils peuvent se réactiver aussi.': 'They emerge after birth and turn into lifelong reflexes. They can also be reactivated.',
  'Les réflexes posturaux dits de vie :': 'Postural reflexes, known as lifelong reflexes:',
  'Ils sont observables toute la vie si tout va bien.': 'They can be observed throughout life if all goes well.',
  'Ils évoluent en 3 étapes :': 'They develop in 3 stages:',
  'L’émergence': 'Emergence,',
  'où le « programme réflexe » s’active et se développe.': 'when the “reflex programme” is activated and develops.',
  'La maturation': 'Maturation,',
  'pendant laquelle le mouvement réflexe est déclenché et répété jusqu’à l’acquisition de la compétence en lien avec le réflexe.': 'during which the reflex movement is triggered and repeated until the skill linked to the reflex is acquired.',
  'L’intégration': 'Integration,',
  'où le mouvement devient volontaire et précis. S’ensuit la transformation en réflexes de vie.': 'when the movement becomes voluntary and precise. It then turns into a lifelong reflex.',

  // Les rôles
  'Quels sont les rôles des réflexes archaïques ?': 'What do primitive reflexes do?',
  'De la période in utero à l’enfance : La création de synapses.': 'From the womb to childhood: creating synapses.',
  'Les réflexes archaïques permettent la maturation du système nerveux central. En effet, à la naissance les différentes parties du système nerveux central (les deux hémisphères, le cervelet, la moelle épinière...) sont en place mais ne sont pas fonctionnelles à 100 % car les connexions entre elles (grâce aux synapses), sont parcimonieuses.': 'Primitive reflexes allow the central nervous system to mature. At birth, the different parts of the central nervous system (the two hemispheres, the cerebellum, the spinal cord...) are in place but not yet 100% functional, because the connections between them (made by synapses) are sparse.',
  'Lorsqu’un réflexe archaïque se déclenche au niveau d’une partie du corps, il y a création de synapses dans la partie du cerveau qui gère cette zone du corps.': 'When a primitive reflex is triggered in one part of the body, synapses are created in the part of the brain that controls that area.',
  'Lorsqu’il y a assez de synapses dans la zone du cerveau (c’est à dire assez de mouvements effectués), le réflexe archaïque s’intègre.': 'Once there are enough synapses in that area of the brain (that is, once enough movements have been made), the primitive reflex integrates.',
  'Il y aura donc une représentation nerveuse du corps dans le cerveau, c’est la première image corporelle.': 'The brain then holds a neural representation of the body: this is the first body image.',
  'et puis...': 'and then...',
  'Les réflexes de vie émergent suite à l’intégration des réflexes archaïques. Ces réflexes de vie permettent d’acquérir toutes les ressources pour préserver l’équilibre, la stabilité, la protection et la souplesse du corps face aux milieux externes et aux stimulations sensorielles. Ils nous permettent d’exprimer notre plein potentiel, d’avancer de façon sereine et de connaître la joie simple de vivre en harmonie avec soi et le monde.': 'Lifelong reflexes emerge once the primitive reflexes have integrated. They give us all the resources we need to maintain the body’s balance, stability, protection and suppleness in the face of our surroundings and of sensory stimulation. They allow us to express our full potential, to move forward serenely and to know the simple joy of living in harmony with ourselves and the world.',

  // Les situations
  'Dans quelles situations un suivi en réflexes est il recommandé ?': 'When is reflex work recommended?',
  'Lorsque les réflexes archaïques ne sont que partiellement intégrés, il en découle des difficultés spécifiques à chaque individu, des gestes imprécis, des troubles du comportement, de la pensée...': 'When primitive reflexes are only partially integrated, difficulties follow that are specific to each person: imprecise movements, behavioural difficulties, difficulties with thinking...',
  'Il n’y a pas d’âge pour effectuer un suivi en réflexes archaïques, les adultes ont eu l’habitude de compenser ou de vivre avec leurs situations difficiles tandis que chez les enfants, adolescents ce manque d’intégration des réflexes va s’illustrer à partir de 5/6 ans lorsqu’il vient impacter les apprentissages volontaires. Autant d’énergie et d’attention qui ne sont pas disponibles pour d’autres tâches.': 'There is no age limit for primitive reflex work. Adults have grown used to compensating for their difficulties or living with them, while in children and teenagers this lack of reflex integration shows from the age of 5 or 6, when it starts to affect voluntary learning. All of this takes energy and attention that are not available for other tasks.',
  'Les réflexes nous permettent de travailler la sphère corporelle, la sphère cognitive et la sphère émotionnelle. Voici quelques exemples :': 'Reflexes allow us to work on the physical, cognitive and emotional spheres. Here are a few examples:',
  'Corporelle': 'Physical',
  'Un manque de coordination, d’équilibre, un problème de posture, des difficultés à nouer ses lacets, à attraper une balle, à courir, des entorses à répétition, de l’énurésie, de l’agitation...': 'Poor coordination or balance, posture problems, difficulty tying shoelaces, catching a ball or running, repeated sprains, bedwetting, restlessness...',
  'Émotionnelle': 'Emotional',
  'Des difficultés à communiquer avec les autres enfants, à trouver sa place, le besoin de rester collé à ses parents, beaucoup de timidité, le manque de confiance en soi, le contrôle permanent, de l’insécurité intérieure, l’efficacité du traitements des données sensorielles, addiction, comportement compulsif, faire les choses dans l’ordre.': 'Difficulty communicating with other children or finding one’s place, the need to stay close to one’s parents, strong shyness, lack of self-confidence, a constant need for control, inner insecurity, how efficiently sensory information is processed, addiction, compulsive behaviour, doing things in order.',
  'Cognitive': 'Cognitive',
  'Des difficultés à se concentrer, à lire, à écrire, un manque d’organisation, des troubles de la mémoire, de raisonnement, un manque d’inhibition, des troubles DYS (dyslexie, dysgraphie, dyspraxie, dyscalculie...), des difficultés dans les apprentissages scolaires...': 'Difficulty concentrating, reading or writing, lack of organisation, difficulties with memory or reasoning, lack of inhibition, specific learning difficulties (dyslexia, dysgraphia, dyspraxia, dyscalculia...), difficulties with schoolwork...',

  // Le suivi
  'Comment les intégrer ?': 'How are they integrated?',
  'Pendant les séances, le consultant propose des séries de mouvements rythmiques. Ces mouvements peuvent être passifs (le consultant stimule avec douceur le corps de la personne) ou actifs (la personne bouge son corps).': 'During the sessions, the consultant offers series of rhythmic movements. These movements can be passive (the consultant gently stimulates the person’s body) or active (the person moves their own body).',
  'Ces mouvements doivent être réguliers, sans effort, coordonnés, fluides et en rythme. Ils ne doivent pas s’accompagner de mouvements involontaires d’autres parties du corps que celles stimulées. S’ils sont saccadés ou manquent de coordination, cela peut révéler une immaturité ou un dysfonctionnement neuro-sensorimoteur. Ce sont des mouvements simples, qui doivent être pratiqués de manière précise et consciente.': 'These movements should be regular, effortless, coordinated, fluid and rhythmic. They should not come with involuntary movements of parts of the body other than those being stimulated. If they are jerky or lack coordination, this may reveal neuro-sensorimotor immaturity or dysfunction. They are simple movements, which must be practised precisely and consciously.',
  'Ils ont pour but de permettre une maturation efficace du système nerveux et des fonctions motrices.': 'Their purpose is to allow the nervous system and motor functions to mature effectively.',
  'Lors des premières séances de RMTi©, vous apprendrez à réaliser ces mouvements avec précision et en rythme. Certaines personnes ont besoin de pratiquer ces mouvements de manière passive pendant un certain temps, avant de parvenir à les faire seul. Le consultant proposera, selon les besoins et les objectifs des personnes, des mouvements rythmiques et l’intégration de certains réflexes archaïques.': 'In the first RMTi© sessions, you will learn to do these movements precisely and rhythmically. Some people need to practise them passively for a while before they can do them on their own. Depending on each person’s needs and goals, the consultant will suggest rhythmic movements and the integration of certain primitive reflexes.',
  'Une enfant tend ses mains couvertes d’argile': 'A child holding out her clay-covered hands',
  'Comment se déroule un suivi ?': 'How does it work in practice?',
  'Dans un premier temps je propose d’établir un bilan des réflexes afin d’évaluer les difficultés d’apprentissage ou de posture et de fixer les objectifs de consultation.': 'I first suggest a reflex assessment, to evaluate any learning or posture difficulties and set the goals of the sessions.',
  'En fonction du bilan il faut compter entre 3 à 6 séances max de 45 minutes espacées de 3 à 5 semaines.': 'Depending on the assessment, allow for 3 to 6 sessions at most, of 45&nbsp;minutes each, 3 to 5&nbsp;weeks apart.',
  'C’est entre vos mains :': 'It’s in your hands:',
  'Enfin, entre chaque séance, vous devrez effectuer des mouvements à la maison à une régularité que vous aurez choisie. Votre engagement sera votre meilleur allié dans la réussite de votre objectif.': 'Finally, between sessions you will need to do some movements at home, as regularly as you have chosen. Your commitment will be your best ally in reaching your goal.',

  // Audrey Marat
  'Qui suis-je ?': 'Who am I?',
  'Passionnée de sciences de l’éducation et de la petite enfance, je suis éducatrice Montessori AMI et co-fondatrice de l’école Poussières d’Étoiles à Chamonix Mont Blanc. C’est dans le prolongement de mes interactions avec les enfants que j’ai compris que quelque chose de bien plus « profond », « primitif » guidait leurs comportements. J’inclus donc dans ma classe et en Forest school des activités permettant l’intégration des réflexes.': 'With a passion for education and early childhood, I am an AMI Montessori educator and co-founder of the Poussières d’Étoiles school in Chamonix Mont Blanc. It was through my interactions with children that I understood that something much “deeper”, more “primitive”, was guiding their behaviour. So in my classroom and in Forest school I include activities that support reflex integration.',
  'Je suis certifiée RMTi© en réflexes archaïques.': 'I am RMTi© certified in primitive reflexes.',
  'Je reçois en cabinet afin d’effectuer un bilan de vos réflexes et de procéder au suivi personnalisé de leur intégration.': 'I welcome you at my practice to assess your reflexes and provide personalised follow-up as they integrate.',
  'Audrey Marat, un livre à la main': 'Audrey Marat holding a book',
  'Logo RMTi, Rhythmic Movement Training International': 'RMTi logo, Rhythmic Movement Training International',
  'Ma certification.': 'My certification.',
  'Formation délivrée par Agnès Canu Martin': 'Training given by Agnès Canu Martin,',
  'FORMATRICE RMTi© CORE-SPECIALISTE MNRI©': 'RMTi© TRAINER, MNRI© CORE SPECIALIST',
  'et Laetitia Lépine': ', and Laetitia Lépine,',
  'FORMATRICE RMTi©': 'RMTi© TRAINER',
  ', Co fondatrices du centre Neurosynchronie.': ', co-founders of the Neurosynchronie centre.',
  'Modules suivis :': 'Modules completed:',
  'Prêt pour l’école.': 'Ready for school.',
  'RMTi© attention, organisation et compréhension.': 'RMTi© focus, organisation and comprehension.',
  'RMTi© émotions, mémoire et comportements.': 'RMTi© emotions, memory and behaviour.',
  'RMTi© Lecture et écriture': 'RMTi© Reading and writing',
  'Faire face à la peur.': 'Facing fear.',
  'Connexions au-delà du cerveau.': 'Connections beyond the brain.',
  'Neurosensoristim 1 et 2.': 'Neurosensoristim 1 and 2.',
  'Bilan et dépistage.': 'Assessment and screening.',
  'RMTi© intensif': 'RMTi© intensive',

  // Réserver
  'Choisissez un jour, puis une heure.': 'Choose a day, then a time.',
  'Tarif 1ère rencontre, test de vos réflexes': 'First meeting, reflex assessment',
  '(environ 1,5h)': '(about 1.5&nbsp;hours)',
  'Tarif du suivi': 'Follow-up session',
  '(environ 45min)': '(about 45&nbsp;min)',
  '75 €': '€75',
  '50 €': '€50',
  '1ère rencontre, test de vos réflexes': 'First meeting, reflex assessment',
  Suivi: 'Follow-up session',
  '50 € - 75 €': '€50 - €75',
  'La réservation en ligne a besoin de JavaScript. Vous pouvez écrire à': 'Online booking needs JavaScript. You can write to',
  'ou envoyer un SMS au 06 64 67 95 02.': `or text ${TELEPHONE}.`,

  // Contact et pied de page
  'Contactez moi': 'Contact me',
  'Je consulte les samedis': 'I see clients on Saturdays',
  'Écrire sur WhatsApp': 'Message on WhatsApp',
  'Nom *': 'Name *',
  'E-mail *': 'Email *',
  Objet: 'Subject',
  Envoyer: 'Send',
  'Une feuille d’arbre découpée en silhouettes d’animaux et de personnes': 'A leaf cut into the shapes of animals and people',
  'Venir au cabinet': 'Getting to the practice',
  'Ouvrir dans Google Maps': 'Open in Google Maps',
  'Pour finir à pied, repérez la cour à la pelouse ovale. L’entrée est au pied de l’immeuble au grand toit gris, sous l’épingle rouge.': 'For the last few steps on foot, look for the courtyard with the oval lawn. The entrance is at the foot of the building with the large grey roof, under the red pin.',
  'Vue aérienne face à la montagne : l’immeuble blanc du cabinet, au grand toit gris en pente, est au centre à droite': 'Aerial view facing the mountain: the white building with the large sloping grey roof, centre right, is where the practice is',
  'Vue aérienne de la place : l’épingle rouge marque l’entrée, au pied de l’immeuble au grand toit gris, au bord de la cour à la pelouse ovale': 'Aerial view of the square: the red pin marks the entrance, at the foot of the building with the large grey roof, beside the courtyard with the oval lawn',
  'Chamonix réflexes archaïques. Tous droits réservés.': 'Chamonix réflexes archaïques. All rights reserved.',
  'Envie d’un site aussi soigné pour votre activité ? Site créé par': 'Would you like a website this carefully made for your business? Site by',
};

// Noms propres, adresses et mots identiques dans les deux langues.
const PAREILS = new Set(['Audrey Marat', 'Audrey Marat, Chamonix', 'Chamonix réflexes archaïques', 'Contact', 'Menu', 'Message', 'FR', 'EN', 'SMS', 'Apexus', 'English version',
  'chamonix@reflexesarchaiques.org', 'Corpus santé,', '7 place Edmond Desailloud, Chamonix', 'Corpus santé, 7 place Edmond Desailloud, Chamonix', 'Rhythmic Movement Training International.', '© 2023-', '.']);

function pageAnglaise() {
  const servies = new Set();
  const traduire = (texte) => {
    const [, avant, coeur, apres] = texte.match(/^(\s*)([^]*?)(\s*)$/);
    const cle = coeur.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
    if (PAREILS.has(cle) || (!TRADUCTIONS[cle] && !/\p{L}/u.test(cle))) return texte;
    if (!TRADUCTIONS[cle]) throw new Error(`À traduire dans outils/anglais.cjs : « ${cle} »`);
    servies.add(cle);
    return (/^,/.test(TRADUCTIONS[cle]) ? '' : avant) + TRADUCTIONS[cle] + apres;
  };
  const echanger = (html, ...paires) => paires.reduce((h, [de, vers]) => {
    if (!h.includes(de)) throw new Error(`Introuvable dans index.html : ${de}`);
    return h.replace(de, vers);
  }, html);

  const francais = readFileSync(join(WWW, 'index.html'), 'utf8');
  const [, adresse] = francais.match(/rel="canonical" href="([^"]+)"/);
  const anglais = echanger(francais.replace(/<!--[^]*?-->\n?/g, ''),
    ['<!doctype html>\n<html lang="fr">', '<!doctype html>\n<!-- Page fabriquée par outils/anglais.cjs. Ne pas la modifier à la main. -->\n<html lang="en">'],
    [`rel="canonical" href="${adresse}"`, `rel="canonical" href="${adresse}en/"`],
    [`property="og:url" content="${adresse}"`, `property="og:url" content="${adresse}en/"`],
    ['og:locale" content="fr_FR"', 'og:locale" content="en_GB"'],
    ['og:locale:alternate" content="en_GB"', 'og:locale:alternate" content="fr_FR"'],
    ['og:image" content="' + adresse + 'img/partage.jpg"', 'og:image" content="' + adresse + 'img/partage-en.jpg"'],
    ['href="en/" hreflang="en" lang="en" translate="no" aria-label="English version"', 'href="../" hreflang="fr" lang="fr" translate="no" aria-label="Version française"'],
    ['<meta charset="utf-8">\n', `<meta charset="utf-8">\n${SANS_TRADUCTION}\n`])
    .replace(/(["\s])((?:css|js|img|fonts)\/)/g, '$1../$2')
    // Données structurées : seuls les textes, pas les adresses.
    .replace(/("(?:name|description|priceRange)": ")([^"]+)"/g, (_, debut, texte) => `${debut}${traduire(texte)}"`)
    .replace(/(<meta (?:name="description"|property="og:(?:title|description)") content=")([^"]+)/g, (_, debut, texte) => debut + traduire(texte))
    .replace(/(\s(?:alt|aria-label)=")([^"]+)/g, (tout, debut, texte) => (texte === 'Version française' ? tout : debut + traduire(texte)))
    .replace(/(<script[^]*?<\/script>|<!--[^]*?-->)|>([^<]+)(?=<)/g, (tout, saute, texte) => (saute ? tout : `>${traduire(texte)}`));

  const inutiles = Object.keys(TRADUCTIONS).filter((cle) => !servies.has(cle));
  if (inutiles.length) throw new Error(`Traductions sans texte français, dans outils/anglais.cjs : ${inutiles.map((c) => `« ${c} »`).join(', ')}`);
  return anglais;
}

if (require.main === module) {
  mkdirSync(dirname(SORTIE), { recursive: true });
  writeFileSync(SORTIE, pageAnglaise());
  console.log(`${SORTIE} : à jour`);
}

module.exports = { pageAnglaise, SORTIE };
