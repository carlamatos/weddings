import type { TranslatedPost } from './blog-i18n';

// The blog in French (app/lib/marketing/blog-i18n.ts): the English articles
// (app/lib/marketing/blog.ts) translated, newest first. `en` is the English slug.

import type { ArticleSection } from './blog';

// The free planning tools, in this language, so each tool's article links to the others.
const TOOLS = [
  { path: '/fr/blog/calculateur-budget-mariage', name: 'Calculateur de budget de mariage', text: 'Répartissez votre budget entre chaque poste de votre mariage, selon vos priorités.' },
  { path: '/fr/blog/combien-d-invites-viendront', name: 'Calculateur d’invités', text: 'Voyez combien de personnes invitées viendront probablement, et si elles entrent dans votre salle.' },
  { path: '/fr/blog/calculateur-date-limite-reponse', name: 'Calculateur de date limite de réponse', text: 'Obtenez votre date limite et quand envoyer les « Réservez la date », les invitations et les rappels.' },
  { path: '/fr/blog/palette-de-couleurs-mariage', name: 'Générateur de palettes de couleurs', text: 'Choisissez un style et une couleur que vous aimez, et obtenez une palette assortie.' },
];

function moreTools(except: string): ArticleSection {
  return {
    heading: 'D’autres outils gratuits pour planifier',
    blocks: [
      { type: 'list', items: TOOLS.filter((t) => t.path !== except).map((t) => `**[${t.name}](${t.path}):** ${t.text}`).concat('**[Tous les guides](/fr/blog)**') },
    ],
  };
}

export const BLOG_FR: TranslatedPost[] = [
  {
    slug: 'diffuser-un-mariage-en-direct',
    en: 'how-to-livestream-a-wedding',
    seo: {
      title: 'Comment diffuser un mariage en direct pour les invités absents',
      description: 'Comment diffuser votre cérémonie de mariage en direct avec YouTube, Zoom, Vimeo ou Facebook, ce qu’il faut le jour J et comment mettre la diffusion sur votre site de mariage.',
      keywords: ['diffuser un mariage en direct', 'mariage en direct', 'diffusion en direct mariage YouTube', 'mariage sur Zoom', 'diffuser la cérémonie de mariage', 'invités à distance mariage'],
    },
    eyebrow: 'Diffusion en direct',
    title: 'Comment diffuser un mariage en direct pour les invités qui ne peuvent pas venir',
    lead: 'Une grand-mère qui ne peut pas voyager, des amis à l’étranger, une cousine avec un nouveau-né : certaines personnes que vous aimez ne pourront pas être à votre mariage. Une diffusion en direct leur permet de voir la cérémonie pendant qu’elle se déroule. Voici comment choisir un service, ce qu’il vous faut le jour J et comment mettre la diffusion sur votre site de mariage pour que vos invités la trouvent facilement.',
    summary: 'Choisir un service de diffusion, se préparer pour le jour J et mettre la diffusion sur votre site de mariage.',
    cardImage: '/images/blog/livestream-how-it-works-fr.jpg',
    cardAlt: 'Une caméra diffuse la cérémonie sur YouTube, Vimeo ou Zoom, et les invités au loin la regardent en direct sur la page des mariés',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/livestream-how-it-works-fr.svg', alt: 'Une caméra diffuse la cérémonie sur un service comme YouTube, Vimeo ou Zoom; vous collez son lien dans MyGala, et les invités au loin regardent la vidéo en direct sur votre page', caption: 'Diffusez avec le service de votre choix, et vos invités regardent sur la page qu’ils connaissent déjà.' },
          { type: 'p', text: 'Diffuser un mariage en direct ne demande pas d’équipe de production. La plupart des couples diffusent la cérémonie avec un téléphone ou une caméra, et un ami s’en occupe. Le plus important, c’est que les invités au loin sachent où regarder et à quelle heure se connecter.' },
        ],
      },
      {
        heading: 'Choisir un service de diffusion',
        id: 'services',
        blocks: [
          { type: 'h3', text: 'YouTube en direct' },
          { type: 'p', text: 'Gratuit, fonctionne sur tous les appareils, et vos invités n’ont pas besoin de compte. Réglez la diffusion sur **Non répertoriée** pour que seules les personnes qui ont le lien la trouvent. **À savoir :** activer le direct sur une nouvelle chaîne peut prendre jusqu’à 24 heures, et diffuser depuis l’application YouTube sur un téléphone demande une chaîne avec quelques abonnés (50 au moment d’écrire ces lignes). Avec une nouvelle chaîne, diffusez depuis un ordinateur portable avec une webcam, et préparez tout une semaine à l’avance.' },
          { type: 'h3', text: 'Zoom ou Google Meet' },
          { type: 'p', text: 'Idéal si vous voulez que les invités au loin soient vus et entendus, par exemple pour saluer les mariés après la cérémonie. Ils ont besoin du lien de la réunion, et certains devront installer l’application. Les forfaits gratuits ont une limite de temps : vérifiez la vôtre avant le jour J.' },
          { type: 'h3', text: 'Vimeo, Facebook Live ou Twitch' },
          { type: 'p', text: 'Ça fonctionne aussi. Facebook ne marche que si la vidéo est publique, ce que la plupart des couples ne veulent pas. Vimeo est un bon choix si vous avez déjà un compte.' },
          { type: 'note', text: 'Vous hésitez? Choisissez YouTube en direct, non répertoriée. C’est gratuit, la vidéo joue directement sur votre site de mariage et vos invités peuvent revoir l’enregistrement ensuite.' },
        ],
      },
      {
        heading: 'Ce qu’il vous faut le jour J',
        id: 'jour-j',
        blocks: [
          {
            type: 'checklist',
            items: [
              '**Un téléphone, une webcam ou une caméra sur un trépied**, tourné vers l’endroit où vous serez, à hauteur de poitrine, à l’horizontale.',
              '**Un bon son.** Le micro du téléphone capte la salle, pas vos vœux. Demandez à l’officiant ou au DJ si vous pouvez prendre le son de leur micro, ou mettez un micro-cravate à l’officiant.',
              '**Internet.** Testez le Wi-Fi de la salle à l’endroit exact. S’il est faible, utilisez un téléphone qui capte bien les données, branché sur un chargeur.',
              '**Un ami responsable.** Quelqu’un qui lance la diffusion, surveille le clavardage et n’est pas aussi demoiselle d’honneur.',
              '**Un essai.** Diffusez cinq minutes depuis la salle quelques jours avant, et regardez depuis un autre téléphone.',
            ],
          },
        ],
      },
      {
        heading: 'Mettre la diffusion sur votre site de mariage',
        id: 'sur-votre-page',
        blocks: [
          { type: 'p', text: 'Vos invités au loin ne devraient pas fouiller leurs courriels pour trouver un lien le jour J. Mettez la diffusion sur votre page d’événement, celle où ils ont répondu à l’invitation. Avec la section **Diffusion en direct** de MyGala :' },
          {
            type: 'list',
            items: [
              '**YouTube, Vimeo, Twitch et Facebook jouent sur votre page.** Vos invités appuient sur lecture sans quitter votre site de mariage.',
              '**Zoom, Google Meet, Teams et les autres ont un bouton « Regarder en direct »** qui ouvre l’appel, car ces services ne permettent pas d’afficher leurs appels dans d’autres sites.',
              '**Ajoutez un message au-dessus du lecteur,** par exemple « La cérémonie commence à 15 h 30, heure de l’Est », pour que les invités dans d’autres fuseaux horaires sachent quand se connecter.',
              '**Collez le lien tôt.** YouTube et la plupart des services donnent le lien quand vous programmez la diffusion : il peut être sur votre page des semaines à l’avance.',
              '**Désactivez-la ensuite,** ou laissez-la pour que vos invités revoient l’enregistrement.',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Programmez votre diffusion sur YouTube, Zoom ou un autre service et copiez son lien.',
              'Dans votre tableau de bord MyGala, choisissez **Diffusion en direct** et collez le lien.',
              'Choisissez **Lecteur vidéo sur la page** ou **Un bouton « Regarder en direct »**, et ajoutez votre message.',
              'Cliquez sur **Enregistrer la diffusion**, puis vérifiez votre page.',
            ],
          },
          { type: 'note', text: 'Faites un rappel à vos invités au loin la veille. Mentionnez la diffusion et l’heure de début dans la note de votre courriel de rappel, avec le lien de votre page.' },
          { type: 'try', text: 'Créez votre site de mariage gratuit et ajoutez votre diffusion', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'cout',
        blocks: [
          { type: 'p', text: 'Diffuser sur YouTube est gratuit. Sur MyGala, la section Diffusion en direct est **offerte seule à 5,99 $ CA**, ou incluse dans [MyGala Live Party](/live-party) (49,99 $ CA) avec les rappels par courriel, le diaporama photo, Find Your Table et toutes les autres fonctions payantes. Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
        ],
      },
    ],
    faqs: [
      { q: 'Quelle est la façon la plus simple de diffuser un mariage en direct?', a: 'Utilisez YouTube en direct, en diffusion non répertoriée, avec une caméra ou un portable sur un trépied. Mettez le lien sur votre site de mariage pour que vos invités au loin sachent où regarder.' },
      { q: 'Puis-je diffuser mon mariage sur Zoom?', a: 'Oui. Zoom est un bon choix si vous voulez que les invités au loin soient vus et entendus. Sur MyGala, un lien Zoom s’affiche comme un bouton « Regarder en direct » qui ouvre la réunion.' },
      { q: 'Est-ce que MyGala diffuse la vidéo?', a: 'Non. Vous diffusez avec YouTube, Zoom, Vimeo, Facebook ou un autre service, et MyGala affiche cette diffusion sur votre page d’événement.' },
      { q: 'Comment garder la diffusion de mon mariage privée?', a: 'Réglez la diffusion YouTube sur Non répertoriée pour qu’elle n’apparaisse pas dans les recherches, et partagez le lien seulement sur votre site de mariage. Pour plus d’intimité, protégez votre page par un mot de passe.' },
      { q: 'Les invités peuvent-ils revoir la diffusion?', a: 'Avec YouTube et Vimeo, l’enregistrement reste au même lien après la diffusion : il continue de jouer sur votre page jusqu’à ce que vous désactiviez la section.' },
      { q: 'Combien coûte la section Diffusion en direct?', a: 'Elle est offerte seule à 5,99 $ CA, ou incluse dans MyGala Live Party (49,99 $ CA). Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
    ],
    related: ['livestream', 'event-reminder-emails', 'password-protection', 'live-photo-slideshow'],
    cta: { title: 'Réunissez tout le monde à votre cérémonie', text: 'Créez votre site de mariage gratuit et ajoutez votre diffusion en une minute.' },
  },
  {
    slug: 'mot-de-passe-site-de-mariage',
    en: 'wedding-website-password',
    seo: {
      title: 'Votre site de mariage devrait-il avoir un mot de passe?',
      description: 'Ce qu’un mot de passe protège sur votre site de mariage et ce qu’il ne protège pas, quand ça vaut la peine et comment vos invités entrent sans complication.',
      keywords: ['mot de passe site de mariage', 'site de mariage privé', 'site de mariage protégé par mot de passe', 'confidentialité site de mariage', 'cacher son site de mariage de Google'],
    },
    eyebrow: 'Confidentialité',
    title: 'Votre site de mariage devrait-il avoir un mot de passe?',
    lead: 'Votre site de mariage affiche vos noms, la date, le lieu et peut-être votre ville. La plupart des couples partagent le lien sans mot de passe, et tout va bien. Pour certains, un mot de passe vaut l’étape de plus. Voici ce qu’il protège, ce qu’il ne protège pas et comment le rendre facile pour vos invités.',
    summary: 'Ce qu’un mot de passe protège sur votre site de mariage, ce qu’il ne protège pas, et comment vos invités entrent.',
    cardImage: '/images/blog/wedding-website-password-fr.jpg',
    cardAlt: 'Le mot de passe imprimé sur l’invitation, un écran de page privée sur un téléphone et le site de mariage qui s’ouvre',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/wedding-website-password-fr.svg', alt: 'Le mot de passe est imprimé sur l’invitation à côté du lien; les invités le tapent une fois sur un écran de page privée, et le site de mariage s’ouvre', caption: 'Imprimez le mot de passe à côté du lien, et vos invités le tapent une seule fois.' },
        ],
      },
      {
        heading: 'Sans mot de passe, qui peut voir votre page?',
        id: 'sans-mot-de-passe',
        blocks: [
          { type: 'p', text: 'Toute personne qui a le lien. Sur MyGala, une nouvelle page n’apparaît pas dans les moteurs de recherche à moins que vous le choisissiez : un inconnu tombe donc rarement dessus. Mais un lien voyage : il est transféré, collé dans une conversation de groupe ou partagé par un invité sur les réseaux sociaux, et l’aperçu montre vos noms et votre photo.' },
        ],
      },
      {
        heading: 'Quand un mot de passe vaut la peine',
        id: 'quand',
        blocks: [
          {
            type: 'list',
            items: [
              '**Votre mariage a lieu dans une maison privée,** ou votre page affiche votre adresse.',
              '**Vous êtes des personnalités publiques,** ou l’un de vous travaille avec le public et veut garder sa vie privée à part.',
              '**Votre liste d’invités est petite** et vous ne voulez pas que des gens non invités voient les détails.',
              '**Votre page contient des photos de famille ou d’enfants** que vous préférez montrer seulement à ceux qui vous connaissent.',
              '**Un lien a déjà trop circulé,** par exemple pour un anniversaire ou un événement précédent.',
            ],
          },
          { type: 'p', text: 'Si rien de cela ne s’applique, vous n’en avez probablement pas besoin. Un mot de passe, c’est une chose de plus à taper, et certains invités plus âgés trouvent ça mêlant.' },
        ],
      },
      {
        heading: 'Ce qu’un mot de passe protège, et ce qu’il ne protège pas',
        id: 'ce-qu-il-protege',
        blocks: [
          { type: 'h3', text: 'Il protège' },
          {
            type: 'list',
            items: [
              '**Tout ce qui est sur votre page :** les détails, le lieu, votre histoire et vos photos.',
              '**Tout ce que vos invités peuvent y faire :** répondre, partager des photos, demander des chansons, chercher leur table et s’inscrire au repas-partage. Tout demande le mot de passe.',
              '**Les résultats de recherche et les aperçus de liens.** Une page verrouillée est tenue à l’écart des moteurs de recherche, et un lien partagé affiche une carte générale « événement privé » au lieu de vos noms et de votre photo.',
            ],
          },
          { type: 'h3', text: 'Il ne protège pas' },
          {
            type: 'list',
            items: [
              '**Ce que vos invités transmettent.** Un invité peut transférer le lien avec le mot de passe, ou prendre une capture d’écran. Un mot de passe garde les inconnus dehors, pas les invités déterminés.',
              '**Ce que vous publiez ailleurs.** Si le lieu et la date sont sur vos réseaux sociaux, le mot de passe ne les cache pas.',
              '**Vos invitations.** Une invitation envoyée par courriel ou texto montre la carte avec la date et le lieu, comme une invitation papier.',
            ],
          },
          { type: 'note', text: 'Voyez le mot de passe comme la serrure de la porte, pas comme un coffre-fort. Il empêche les mauvaises personnes d’entrer, et c’est tout ce dont la plupart des couples ont besoin.' },
        ],
      },
      {
        heading: 'Comment vos invités entrent',
        id: 'comment-entrer',
        blocks: [
          {
            type: 'list',
            items: [
              '**Mettez le mot de passe à côté du lien.** Quand vous envoyez vos invitations depuis MyGala, le mot de passe est inclus pour vous : vos invités ont les deux ensemble.',
              '**Ils le tapent une fois.** La page reste ensuite ouverte sur ce téléphone ou cet ordinateur pendant 30 jours.',
              '**Ni compte ni courriel.** Vos invités tapent seulement le mot de passe.',
              '**Le changer déconnecte tout le monde.** S’il a trop circulé, choisissez-en un nouveau, et chacun devra taper le nouveau la prochaine fois.',
            ],
          },
          { type: 'p', text: 'Choisissez quelque chose de facile à taper et à dire à voix haute : un mot qui compte pour vous deux, comme **lilas** ou **erable2027**. Évitez les caractères qui se ressemblent, comme **0** et **O**.' },
          {
            type: 'checklist',
            items: [
              'Dans votre tableau de bord MyGala, choisissez **Mot de passe**.',
              'Tapez un mot de passe (au moins 4 caractères) et activez la protection.',
              'Envoyez vos invitations. Le mot de passe est inclus à côté de votre lien.',
            ],
          },
          { type: 'try', text: 'Créez votre site de mariage gratuit', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'cout',
        blocks: [
          { type: 'p', text: 'Sur MyGala, la protection par mot de passe est **offerte seule à 9,99 $ CA**, ou incluse dans [MyGala Live Party](/live-party) (49,99 $ CA) avec toutes les autres fonctions payantes. Les deux sont un seul paiement pour une page d’événement, pour 12 mois. Elle fonctionne aussi sur votre propre domaine.' },
        ],
      },
    ],
    faqs: [
      { q: 'Mon site de mariage devrait-il être protégé par un mot de passe?', a: 'Seulement si vous en avez besoin : par exemple si le mariage a lieu dans une maison privée, si votre page affiche votre adresse ou si vous voulez réserver les détails à vos invités. Sinon, une page qui n’apparaît pas dans les moteurs de recherche est assez privée pour la plupart des couples.' },
      { q: 'Peut-on trouver mon site de mariage sur Google?', a: 'Sur MyGala, non, à moins que vous choisissiez d’afficher votre page dans les recherches. Une page protégée par mot de passe est toujours tenue à l’écart des moteurs de recherche.' },
      { q: 'Mes invités doivent-ils créer un compte?', a: 'Non. Ils tapent seulement le mot de passe que vous leur avez donné. Ni inscription ni courriel.' },
      { q: 'Doivent-ils taper le mot de passe chaque fois?', a: 'Non. Une fois entré, la page reste ouverte sur cet appareil pendant 30 jours, à moins que vous changiez le mot de passe.' },
      { q: 'Comment donner le mot de passe à mes invités?', a: 'Mettez-le à côté de votre lien sur vos invitations. Les invitations envoyées depuis MyGala l’incluent pour vous.' },
      { q: 'Combien coûte la protection par mot de passe?', a: 'Sur MyGala, elle est offerte seule à 9,99 $ CA, ou incluse dans MyGala Live Party (49,99 $ CA). Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
    ],
    related: ['password-protection', 'custom-domain', 'invitations', 'livestream'],
    cta: { title: 'Partagez votre mariage seulement avec vos invités', text: 'Créez votre site de mariage gratuit, et ajoutez un mot de passe quand vous voulez.' },
  },
  {
    slug: 'rappels-mariage-par-courriel',
    en: 'wedding-reminder-emails',
    seo: {
      title: 'Rappels de mariage par courriel : quoi envoyer et quand',
      description: 'Un calendrier simple pour les courriels de votre mariage : réservez la date, invitations, relances, rappels une semaine et un jour avant, et remerciements.',
      keywords: ['rappel de mariage par courriel', 'quand envoyer les rappels de mariage', 'calendrier des invitations de mariage', 'relance réponse mariage', 'quand envoyer les faire-part de mariage', 'rappel la veille du mariage'],
    },
    eyebrow: 'Invités',
    title: 'Rappels de mariage par courriel : quoi envoyer et quand',
    lead: 'Entre le « réservez la date » et la carte de remerciement, vos invités ont de vos nouvelles cinq ou six fois. Si vous envoyez trop peu, ils oublient de répondre ou arrivent à la mauvaise heure. Si vous envoyez trop, ils arrêtent de lire. Voici un calendrier simple, quoi mettre dans chaque message et lesquels peuvent partir tout seuls.',
    summary: 'Un calendrier des courriels de mariage, du « réservez la date » aux remerciements, et quoi écrire dans chacun.',
    cardImage: '/images/blog/wedding-email-timeline-fr.jpg',
    cardAlt: 'Un calendrier : réservez la date, invitation, date limite, relance, rappels une semaine et un jour avant, et remerciements',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/wedding-email-timeline-fr.svg', alt: 'Réservez la date 6 à 8 mois avant, invitation 6 à 8 semaines avant, date limite de réponse 3 à 4 semaines avant, une relance aux invités sans réponse, des rappels une semaine et un jour avant, et des remerciements dans les 3 mois après le mariage', caption: 'Tout le calendrier d’un coup d’œil. Pour un mariage à destination, ajoutez quelques semaines à chaque étape.' },
        ],
      },
      {
        heading: 'Le calendrier',
        id: 'calendrier',
        blocks: [
          { type: 'h3', text: '1. Réservez la date : 6 à 8 mois avant' },
          { type: 'p', text: 'L’essentiel seulement : vos noms, la date, la ville et « invitation à suivre ». Pour un mariage à destination ou une longue fin de semaine, envoyez-le 8 à 12 mois avant pour que vos invités puissent réserver leur voyage.' },
          { type: 'h3', text: '2. Invitation : 6 à 8 semaines avant' },
          { type: 'p', text: 'Tous les détails et comment répondre, avec votre date limite. Trois mois avant pour un mariage à destination.' },
          { type: 'h3', text: '3. Date limite de réponse : 3 à 4 semaines avant' },
          { type: 'p', text: 'Assez tôt pour donner le nombre final au traiteur et terminer le plan de table. Pas sûrs de la date? Essayez le [calculateur de date limite de réponse](/fr/blog/calculateur-date-limite-reponse), gratuit.' },
          { type: 'h3', text: '4. Une relance pour ceux qui n’ont pas répondu' },
          { type: 'p', text: 'Quelques jours avant la date limite, une note courte et aimable, seulement aux invités qui n’ont pas répondu. Restez léger : « On aimerait savoir si vous serez des nôtres. Merci de répondre d’ici vendredi. »' },
          { type: 'h3', text: '5. Rappel : 1 semaine avant' },
          { type: 'p', text: 'Le côté pratique dont vos invités ont besoin maintenant : l’heure de début, l’adresse, le stationnement, le code vestimentaire, le plan en cas de pluie et le lien de la diffusion pour ceux qui regardent de chez eux.' },
          { type: 'h3', text: '6. Rappel : 1 jour avant' },
          { type: 'p', text: 'Court et chaleureux : l’heure, l’adresse et « à demain ». C’est celui que la plupart des invités ouvrent vraiment le jour J.' },
          { type: 'h3', text: '7. Remerciements : dans les 3 mois après' },
          { type: 'p', text: 'Remerciez vos invités d’être venus et pour leur cadeau. Ajoutez un lien vers les photos qu’ils ont partagées, pour qu’ils revivent la journée.' },
        ],
      },
      {
        heading: 'Quoi écrire dans un rappel',
        id: 'quoi-ecrire',
        blocks: [
          { type: 'p', text: 'Vos invités lisent en diagonale. Mettez la ligne la plus utile en premier, et gardez le reste court.' },
          {
            type: 'list',
            items: [
              '**Quand :** « La cérémonie commence à 15 h pile. Merci d’arriver vers 14 h 30. »',
              '**Où :** le nom de la salle et l’adresse, et quelle entrée si ce n’est pas évident.',
              '**Comment s’y rendre :** stationnement, navette ou la station de métro la plus proche.',
              '**Quoi apporter ou porter :** « La cérémonie est dehors, sur le gazon : talons larges et une petite laine. »',
              '**Un lien** vers votre site de mariage pour tout le reste.',
            ],
          },
          { type: 'note', text: 'Ne répétez pas toute l’invitation. Un rappel de cinq lignes se lit; un rappel de cinquante lignes, non.' },
        ],
      },
      {
        heading: 'Comment les envoyer avec MyGala',
        id: 'avec-mygala',
        blocks: [
          { type: 'h3', text: 'Réservez la date, invitations et remerciements' },
          { type: 'p', text: 'Créez-les dans **Inviter** : choisissez un « réservez la date », une invitation ou une carte de remerciement, changez le texte et envoyez par courriel, texto ou WhatsApp. Vous pouvez envoyer tout de suite ou programmer l’envoi. Pour relancer les invités qui n’ont pas répondu, filtrez par **Sans réponse** et renvoyez-leur le courriel. Tout cela est gratuit.' },
          { type: 'h3', text: 'Les rappels avant l’événement' },
          { type: 'p', text: 'Avec les rappels par courriel, vous choisissez quand ils partent (1 mois, 3 semaines, 2 semaines, 1 semaine, 3 jours ou 1 jour avant), vous écrivez une note, et MyGala envoie chacun le bon jour :' },
          {
            type: 'list',
            items: [
              '**Seulement aux invités qui ont dit oui** et demandé les mises à jour. Ceux qui ont décliné ne les reçoivent pas.',
              '**Chaque courriel contient la date, l’heure et le lieu,** votre note et un bouton vers votre page.',
              '**Dans la langue de votre page :** français, anglais ou espagnol.',
              '**Si votre date change,** les rappels à venir suivent.',
              '**Chaque rappel a un lien de désabonnement en un clic.**',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Recevez les réponses sur votre page MyGala. Les invités qui laissent cochée la case **Je souhaite recevoir des mises à jour par courriel** rejoignent votre liste de rappels.',
              'Choisissez **Rappels** dans votre tableau de bord et cochez quand ils doivent partir.',
              'Écrivez votre note (stationnement, code vestimentaire, heure de la diffusion) et vérifiez l’aperçu.',
              'Enregistrez. Chaque rappel part tout seul.',
            ],
          },
          { type: 'try', text: 'Créez votre site de mariage gratuit et envoyez vos invitations', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'cout',
        blocks: [
          { type: 'p', text: 'Envoyer les « réservez la date », les invitations et les cartes de remerciement est gratuit sur MyGala. Les rappels automatiques sont **offerts seuls à 9,99 $ CA**, ou inclus dans [MyGala Live Party](/live-party) (49,99 $ CA) avec toutes les autres fonctions payantes. Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
        ],
      },
    ],
    faqs: [
      { q: 'Quand envoyer un rappel de mariage?', a: 'Une semaine avant et un jour avant fonctionnent le mieux. Celui d’une semaine couvre le transport, le stationnement et le code vestimentaire; celui de la veille est un court « à demain » avec l’heure et l’adresse.' },
      { q: 'Comment relancer les invités qui n’ont pas répondu sans être impoli?', a: 'Envoyez une note courte et aimable quelques jours avant votre date limite, seulement aux invités qui n’ont pas répondu. Sur MyGala, filtrez vos invités par « Sans réponse » et renvoyez-leur le courriel.' },
      { q: 'Quand envoyer les invitations de mariage?', a: 'Six à huit semaines avant le mariage, avec le « réservez la date » six à huit mois avant. Pour un mariage à destination, ajoutez quelques mois à chacun.' },
      { q: 'Qui reçoit les rappels automatiques de MyGala?', a: 'Les invités qui ont répondu oui avec une adresse courriel et laissé cochée la case des mises à jour. Ceux qui ont décliné ne les reçoivent pas.' },
      { q: 'Les rappels peuvent-ils être en français?', a: 'Oui. Ils sont envoyés dans la langue de votre page : français, anglais ou espagnol.' },
      { q: 'Combien coûtent les rappels par courriel?', a: 'Les invitations, les « réservez la date » et les cartes de remerciement sont gratuits. Les rappels automatiques sont offerts seuls à 9,99 $ CA, ou inclus dans MyGala Live Party (49,99 $ CA), un seul paiement pour 12 mois.' },
    ],
    related: ['event-reminder-emails', 'invitations', 'rsvp-timeline-reminders', 'livestream'],
    cta: { title: 'Laissez les rappels partir tout seuls', text: 'Créez votre site de mariage gratuit, recevez les réponses et envoyez chaque message au même endroit.' },
  },
  {
    slug: 'nom-de-domaine-site-de-mariage',
    en: 'wedding-website-custom-domain',
    seo: {
      title: 'Comment utiliser votre propre nom de domaine pour votre site de mariage',
      description: 'Comment donner à votre site de mariage sa propre adresse, comme anaetleo.com : choisir le nom, l’acheter, les deux entrées DNS à ajouter et combien ça coûte.',
      keywords: ['nom de domaine site de mariage', 'domaine pour mariage', 'connecter un domaine à mon site de mariage', 'idées de nom de domaine mariage', 'acheter un domaine pour son mariage'],
    },
    eyebrow: 'Votre adresse',
    title: 'Comment utiliser votre propre nom de domaine pour votre site de mariage',
    lead: 'Un site de mariage à anaetleo.com est plus facile à retenir, plus facile à dire à voix haute, et il est superbe sur une invitation papier. La configuration prend une quinzaine de minutes et coûte moins qu’une boîte d’enveloppes. Voici comment choisir un bon nom, l’acheter et le connecter.',
    summary: 'Choisissez un nom de domaine, achetez-le, ajoutez deux entrées DNS, et votre site de mariage a sa propre adresse.',
    cardImage: '/images/blog/custom-domain-how-it-works-fr.jpg',
    cardAlt: 'Achetez un domaine comme anaetleo.com, ajoutez deux entrées DNS, et le site de mariage s’ouvre à cette adresse',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/custom-domain-how-it-works-fr.svg', alt: 'Achetez un domaine comme anaetleo.com chez n’importe quel registraire, ajoutez une entrée A et une entrée CNAME depuis votre tableau de bord, et vos invités voient votre site de mariage à votre propre adresse, avec HTTPS', caption: 'Trois étapes, et c’est Internet qui fait la plus grande partie de l’attente.' },
        ],
      },
      {
        heading: 'Avez-vous besoin de votre propre domaine?',
        id: 'besoin',
        blocks: [
          { type: 'p', text: 'Non. Votre page MyGala a déjà un lien comme **mygala.ca/ana-et-leo**, et il fonctionne parfaitement. Un domaine à vous est un beau plus quand :' },
          {
            type: 'list',
            items: [
              '**Vous imprimez des invitations,** et vos invités taperont l’adresse au lieu de toucher un lien.',
              '**Vos invités l’entendront** dans un discours ou au téléphone, et devront s’en souvenir.',
              '**Vous voulez qu’elle vous ressemble,** avec vos noms et rien d’autre.',
            ],
          },
        ],
      },
      {
        heading: 'Choisir un bon nom',
        id: 'choisir',
        blocks: [
          {
            type: 'list',
            items: [
              '**Vos noms :** anaetleo.com, ana-leo.com, ou leoetana.com si l’autre est pris.',
              '**Votre nom de famille :** lesgagnon.com ou mariagegagnon.com.',
              '**Ajoutez l’année** si vos noms sont pris : anaetleo2027.com.',
              '**Évitez** les traits d’union si possible, et les accents, qui sont difficiles à taper dans une adresse.',
              '**Le .com est le plus facile à retenir.** Le .ca, .love ou .wedding fonctionnent aussi, mais vos invités pourraient taper .com par habitude.',
            ],
          },
          { type: 'note', text: 'Lisez le nom à voix haute à un ami et demandez-lui de le taper. S’il le tape bien du premier coup, c’est un bon nom.' },
        ],
      },
      {
        heading: 'Acheter le domaine',
        id: 'acheter',
        blocks: [
          { type: 'p', text: 'Achetez-le chez n’importe quel registraire de noms de domaine, comme Namecheap, GoDaddy, Cloudflare ou un registraire canadien. La plupart des noms coûtent environ **10 à 20 $ par année**. Le domaine vous appartient, pas à MyGala, et vous pouvez le garder tant que vous le renouvelez, par exemple pour partager des photos après le mariage.' },
          { type: 'p', text: 'Ignorez les extras proposés au moment de payer (courriel, créateurs de sites, forfaits SEO). Vous avez seulement besoin du domaine.' },
        ],
      },
      {
        heading: 'Le connecter à votre site de mariage',
        id: 'connecter',
        blocks: [
          { type: 'p', text: 'Connecter un domaine, c’est lui dire où se trouve votre site. On le fait avec deux **entrées DNS**, quelques lignes de réglages chez votre registraire. MyGala vous montre exactement quoi taper.' },
          {
            type: 'checklist',
            items: [
              'Dans votre tableau de bord MyGala, choisissez **Domaine** et tapez votre domaine.',
              'Chez votre registraire, ouvrez les **réglages DNS** de votre domaine.',
              'Ajoutez une **entrée A** pour **@** avec l’adresse IP affichée dans MyGala.',
              'Ajoutez une **entrée CNAME** pour **www** avec l’adresse affichée dans MyGala.',
              'Attendez que votre tableau de bord indique **Actif**. La plupart des domaines sont prêts en moins d’une heure, mais ça peut prendre jusqu’à 48 heures.',
            ],
          },
          { type: 'p', text: 'Une fois actif, votre page s’ouvre sur votre domaine avec HTTPS (le cadenas dans la barre d’adresse), sans frais de plus. Vos liens de partage, les aperçus et les codes QR des tables passent à votre domaine, et votre lien mygala.ca fonctionne toujours.' },
          { type: 'note', text: 'Si votre registraire a déjà des entrées pour @ ou www (souvent une page « parquée »), supprimez-les d’abord, sinon votre domaine continuera d’afficher la page du registraire.' },
          { type: 'try', text: 'Créez votre site de mariage gratuit', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'cout',
        blocks: [
          { type: 'p', text: 'Le domaine coûte environ 10 à 20 $ par année chez votre registraire. Sur MyGala, le connecter est **offert seul à 9,99 $ CA**, ou inclus dans [MyGala Live Party](/live-party) (49,99 $ CA) avec toutes les autres fonctions payantes. Les deux sont un seul paiement pour une page d’événement, pour 12 mois. S’ils prennent fin, votre page reste en ligne à son adresse mygala.ca.' },
        ],
      },
    ],
    faqs: [
      { q: 'Comment obtenir un nom de domaine pour mon site de mariage?', a: 'Achetez un domaine chez n’importe quel registraire, puis ajoutez les deux entrées DNS que votre site vous donne : une entrée A pour @ et une entrée CNAME pour www. Sur MyGala, votre tableau de bord affiche les deux et vous dit quand le domaine est actif.' },
      { q: 'Combien coûte un domaine pour un site de mariage?', a: 'Habituellement 10 à 20 $ par année chez un registraire. Le connecter sur MyGala est offert seul à 9,99 $ CA, ou inclus dans MyGala Live Party (49,99 $ CA).' },
      { q: 'Dois-je acheter le domaine chez MyGala?', a: 'Non. Achetez-le chez le registraire de votre choix. Le domaine vous appartient entièrement.' },
      { q: 'Combien de temps avant que mon domaine fonctionne?', a: 'Habituellement de quelques minutes à une heure après l’ajout des entrées DNS, mais les changements DNS peuvent prendre jusqu’à 48 heures.' },
      { q: 'Le HTTPS est-il inclus?', a: 'Oui. MyGala configure un certificat SSL gratuit pour votre domaine une fois les entrées vérifiées.' },
      { q: 'Qu’arrive-t-il à mon lien mygala.ca?', a: 'Il fonctionne toujours. Les invités qui l’ont déjà peuvent continuer de l’utiliser.' },
    ],
    related: ['custom-domain', 'password-protection', 'invitations', 'event-templates'],
    cta: { title: 'Donnez à votre mariage sa propre adresse', text: 'Créez votre site de mariage gratuit, puis connectez votre domaine en quelques minutes.' },
  },
  {
    slug: 'remercier-commanditaires-gala',
    en: 'thank-sponsors-at-your-event',
    seo: {
      title: 'Comment remercier les commanditaires de votre gala ou de votre fête',
      description: 'Des idées pour remercier les commanditaires de votre gala, de votre soirée-bénéfice ou de votre quinceañera : avant, pendant et après l’événement, aussi sur votre page.',
      keywords: ['comment remercier les commanditaires', 'remerciements commanditaires gala', 'commanditaires soirée-bénéfice', 'logos des commanditaires site d’événement', 'reconnaissance des commanditaires', 'parrains quinceañera'],
    },
    eyebrow: 'Commanditaires',
    title: 'Comment remercier les commanditaires de votre gala, de votre soirée-bénéfice ou de votre fête',
    lead: 'Derrière beaucoup de grandes célébrations, il y a des gens qui ont donné un coup de main : les parrains qui ont offert le gâteau ou la robe d’une quinceañera, les commerces locaux qui commanditent un gala, une entreprise qui paie le bar d’une soirée-bénéfice. Bien les remercier, et en public, compte beaucoup pour eux. Voici comment le faire avant, pendant et après votre événement.',
    summary: 'Des idées pour remercier vos commanditaires avant, pendant et après votre événement, aussi sur votre page.',
    cardImage: '/images/blog/sponsors-section-fr.jpg',
    cardAlt: 'Une section de page d’événement intitulée Nos commanditaires avec quatre cartes : une boulangerie, une photo d’un oncle et d’une tante, une fleuriste et un DJ',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/sponsors-section-fr.svg', alt: 'Une section de page d’événement intitulée Nos commanditaires avec quatre cartes : le logo d’une boulangerie, la photo d’une tante et d’un oncle qui ont offert la robe, le logo d’une fleuriste et celui d’un DJ, chacune avec un mot de remerciement', caption: 'Un logo ou une photo pour chaque commanditaire, et une ligne sur ce qu’il a offert.' },
          { type: 'p', text: 'Les commanditaires et les parrains donnent parce qu’ils tiennent à vous ou à votre cause. Ce qu’ils veulent en retour est simple : être vus, et se sentir appréciés. La bonne nouvelle, c’est que les deux coûtent très peu.' },
        ],
      },
      {
        heading: 'Qui compte comme commanditaire?',
        id: 'qui',
        blocks: [
          {
            type: 'list',
            items: [
              '**À un gala ou une soirée-bénéfice :** les entreprises qui commanditent une table, donnent des prix pour l’encan ou paient la salle.',
              '**À une quinceañera :** les parrains et marraines (padrinos) qui offrent la robe, le gâteau, la dernière poupée, la tiare, la musique ou le photographe.',
              '**À un mariage :** la famille qui a payé une partie de la journée, ou les padrinos dans plusieurs traditions latino-américaines et philippines.',
              '**À un événement scolaire ou communautaire :** les commerces locaux, le comité de parents, une paroisse ou un club.',
            ],
          },
        ],
      },
      {
        heading: 'Avant l’événement',
        id: 'avant',
        blocks: [
          {
            type: 'list',
            items: [
              '**Mettez-les sur votre page d’événement.** Vos invités la consultent souvent avant le jour J : vos commanditaires sont vus bien plus que dans un programme imprimé.',
              '**Dites ce qu’ils ont offert.** « Panadería Sol, pour le gâteau » vaut plus qu’un logo tout seul.',
              '**Demandez avant de publier.** Certains parrains de la famille préfèrent ne pas être nommés. Les entreprises veulent presque toujours leur logo : demandez-leur une bonne copie.',
            ],
          },
        ],
      },
      {
        heading: 'Pendant l’événement',
        id: 'pendant',
        blocks: [
          {
            type: 'list',
            items: [
              '**Un merci dans les discours.** Nommez chaque commanditaire, ou chaque groupe, à voix haute.',
              '**Des affichettes là où est leur cadeau.** Une petite carte près du gâteau ou des fleurs : « Le gâteau, offert avec amour par Panadería Sol. »',
              '**Leurs logos à l’écran.** S’il y a un écran dans la salle, montrez les logos de vos commanditaires entre les discours.',
              '**Une place d’honneur** pour les parrains de la famille.',
            ],
          },
        ],
      },
      {
        heading: 'Après l’événement',
        id: 'apres',
        blocks: [
          {
            type: 'list',
            items: [
              '**Une carte de remerciement personnelle** dans les semaines qui suivent, idéalement avec une photo de leur cadeau à la fête.',
              '**Gardez-les sur votre page** quelque temps, pour que les invités qui reviennent voir les photos les voient aussi.',
              '**Identifiez-les** quand vous partagez les photos, si c’est une entreprise et qu’elle le souhaite.',
            ],
          },
          { type: 'note', text: 'Pour une entreprise commanditaire, le meilleur merci est une courte note avec le nombre d’invités et une photo de son logo à l’événement. Ça l’aide à justifier sa commandite l’an prochain.' },
        ],
      },
      {
        heading: 'Ajouter une section Commanditaires à votre page',
        id: 'sur-votre-page',
        blocks: [
          { type: 'p', text: 'La section **Commanditaires** de MyGala montre chaque commanditaire sur sa propre carte, sur la même page où vos invités répondent :' },
          {
            type: 'list',
            items: [
              '**Un logo ou une photo** pour chacun, avec une courte description de 280 caractères maximum.',
              '**Les logos à fond transparent** peuvent aller sur une couleur de votre choix; les photos peuvent remplir tout l’espace.',
              '**Jusqu’à 30 commanditaires,** dans l’ordre que vous voulez.',
              '**Votre propre titre,** comme « Merci à nos commanditaires », et une page en français, en anglais ou en espagnol.',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Dans votre tableau de bord MyGala, choisissez **Commanditaires** et cliquez sur **Ajouter un commanditaire**.',
              'Téléversez son logo ou une photo, et écrivez ce qu’il a offert.',
              'Placez-les dans l’ordre avec les flèches, et activez la section.',
              'Ouvrez votre page pour vérifier, et renommez la section dans l’éditeur si vous voulez.',
            ],
          },
          { type: 'try', text: 'Créez la page gratuite de votre événement', occasion: 'celebration' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'cout',
        blocks: [
          { type: 'p', text: 'Créer votre page d’événement est gratuit. La section Commanditaires est **offerte seule à 5,99 $ CA**, ou incluse dans [MyGala Live Party](/live-party) (49,99 $ CA) avec le diaporama photo, les demandes de chansons et toutes les autres fonctions payantes. Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
        ],
      },
    ],
    faqs: [
      { q: 'Comment remercier les commanditaires d’un événement?', a: 'Nommez-les sur votre page d’événement avant le jour J, remerciez-les dans les discours, mettez de petites affichettes près de ce qu’ils ont offert, et envoyez une carte de remerciement personnelle après, idéalement avec une photo.' },
      { q: 'Que font les padrinos à une quinceañera?', a: 'Les padrinos et madrinas sont des proches qui offrent ou paient une partie de la fête, comme la robe, le gâteau, la tiare, la dernière poupée ou la musique. On les remercie souvent par leur nom pendant la célébration.' },
      { q: 'Dois-je demander avant d’afficher un commanditaire?', a: 'Oui. Les entreprises veulent presque toujours leur logo : demandez-leur une bonne copie. Certains parrains de la famille préfèrent ne pas être nommés en public.' },
      { q: 'Combien de commanditaires puis-je ajouter sur MyGala?', a: 'Jusqu’à 30, chacun avec un logo ou une photo et une courte description.' },
      { q: 'La section peut-elle être en français?', a: 'Oui. Votre page peut être en français, en anglais ou en espagnol, et vous pouvez donner votre propre titre à la section.' },
      { q: 'Combien coûte la section Commanditaires?', a: 'Elle est offerte seule à 5,99 $ CA, ou incluse dans MyGala Live Party (49,99 $ CA). Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
    ],
    related: ['live-photo-slideshow', 'custom-sections', 'invitations', 'event-page-translations'],
    cta: { title: 'Donnez à vos commanditaires le merci qu’ils méritent', text: 'Créez votre page d’événement gratuite et ajoutez vos commanditaires en quelques minutes.' },
  },
  {
    slug: 'plan-de-table-code-qr',
    en: 'qr-code-seating-chart',
    seo: {
      title: 'Plan de table à code QR : comment vos invités trouvent leur table',
      description: 'Comment fonctionne un plan de table à code QR à un mariage ou un gala, comment il se compare aux cartes d’escorte et au plan imprimé, et comment le préparer en quelques minutes.',
      keywords: ['plan de table code QR', 'comment les invités trouvent leur table', 'plan de table numérique', 'alternative au plan de table imprimé', 'plan de table mariage QR', 'placement des invités mariage'],
    },
    eyebrow: 'Plan de table',
    title: 'Le plan de table à code QR : comment vos invités trouvent leur table',
    lead: 'Un plan de table n’a qu’une mission : mener chaque invité à la bonne table, rapidement. Un plan à code QR le fait avec une seule petite affiche à l’entrée : vos invités la scannent, tapent leur nom et voient leur table sur leur propre téléphone. Voici comment ça marche, comment ça se compare aux cartes d’escorte et au plan imprimé, et comment le préparer.',
    summary: 'Comment fonctionne un plan de table à code QR, pourquoi il bat le plan imprimé et comment le préparer en quelques minutes.',
    cardImage: '/images/blog/find-your-table-how-it-works-fr.jpg',
    cardAlt: 'Un invité scanne une affiche à code QR, tape son nom sur son téléphone et voit sa table, la table 4',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/find-your-table-how-it-works-fr.svg', alt: 'Trois étapes : un invité scanne l’affiche à code QR à l’entrée, tape son nom sur son téléphone et voit sa table, la table 4', caption: 'Scanner, taper un nom, voir la table. C’est tout ce que vos invités ont à faire.' },
          { type: 'p', text: 'À la plupart des réceptions, le plan de table est une grande affiche imprimée sur un chevalet près de l’entrée. C’est joli, mais à l’arrivée des invités, tout le monde s’attroupe devant pour chercher son nom. Et si quelqu’un annule ou que deux tables changent la veille, l’affiche est déjà imprimée.' },
        ],
      },
      {
        heading: 'Trois façons d’indiquer leur place à vos invités',
        id: 'options',
        blocks: [
          { type: 'h3', text: 'Un plan de table imprimé' },
          { type: 'p', text: 'Une grande affiche avec chaque table et ses invités. **Les plus :** c’est un bel élément de décor, imprimé une seule fois. **Les moins :** les invités s’attroupent, les noms sont difficiles à trouver dans une longue liste, et chaque changement demande une réimpression ou une correction à la main.' },
          { type: 'h3', text: 'Les cartes d’escorte' },
          { type: 'p', text: 'Une petite carte par invité avec son nom et sa table, placées par ordre alphabétique. **Les plus :** chaque invité prend la sienne. **Les moins :** une carte par invité à imprimer, trier et disposer, et un invité dont la carte manque ou est mal placée bloque la file.' },
          { type: 'h3', text: 'Un plan de table à code QR' },
          { type: 'p', text: 'Une petite affiche avec un code QR. Vos invités la scannent avec l’appareil photo de leur téléphone, tapent leur nom et voient leur table. **Les plus :** pas d’attroupement, rien à réimprimer, et chaque changement est en direct. **Les moins :** il faut un téléphone, alors gardez une copie de la liste avec votre coordonnatrice pour l’invité qui n’en a pas.' },
          { type: 'image', src: '/images/blog/printed-vs-qr-seating-chart-fr.svg', alt: 'À gauche, des invités s’attroupent devant un plan de table imprimé avec une note « À réimprimer ». À droite, une petite affiche à code QR, et chaque invité cherche sa table sur son propre téléphone', caption: 'Le même travail, une file bien différente à l’entrée.' },
        ],
      },
      {
        heading: 'Pourquoi les couples passent au plan de table à code QR',
        id: 'avantages',
        blocks: [
          {
            type: 'list',
            items: [
              '**Pas d’attroupement à l’entrée.** Tout le monde cherche sa table en même temps, chacun sur son téléphone, et la file avance.',
              '**Des changements jusqu’à la dernière minute.** Déplacez un invité le matin du mariage et l’affiche montre déjà la nouvelle table. Rien à réimprimer.',
              '**Discret.** Les invités ne voient que les noms qui correspondent à ce qu’ils tapent, jamais le plan complet.',
              '**Facile à lire.** La table s’affiche en grosses lettres sur le téléphone de chacun, ce qui aide ceux qui ont du mal avec les petits caractères d’une affiche.',
              '**Indulgent.** Les accents et les majuscules ne comptent pas, et une partie du nom suffit : « ana m » trouve Ana Martínez.',
              '**Moins à imprimer.** Une petite affiche (ou quatre cartes de table) remplace un grand panneau ou une pile de cartes d’escorte.',
            ],
          },
          { type: 'note', text: 'Vous aimez le look d’un plan de table ? Gardez un panneau décoratif avec seulement les noms des tables, et laissez le code QR faire la recherche.' },
        ],
      },
      {
        heading: 'Comment préparer votre plan de table à code QR avec MyGala',
        id: 'comment',
        blocks: [
          { type: 'p', text: '[Find Your Table](/features/find-your-table) de MyGala utilise la liste d’invités de votre page : vos invités cherchent les mêmes noms que ceux que vous avez invités.' },
          {
            type: 'checklist',
            items: [
              'Ajoutez vos invités dans **Invités et réponses** : importez un tableur ou vos contacts, ou ajoutez-les un par un.',
              'Ouvrez **Find Your Table** et créez vos tables : nombre de places, rondes ou longues, et un numéro ou un nom comme « Tournesol ».',
              'Glissez vos invités sur leurs tables. Vous préférez une liste ? Tapez la table de chaque invité, ou collez votre plan directement depuis Excel ou Google Sheets.',
              'Activez **Permettre aux invités de trouver leur table** et imprimez l’affiche à code QR : une grande affiche, ou quatre petites cartes par page.',
              'Scannez-la avec votre propre téléphone, cherchez un invité ou deux, puis placez-la à l’entrée, à la table d’accueil ou au bar.',
            ],
          },
          { type: 'screenshot', src: '/images/features/find-your-table-seating-map.webp', alt: 'Le plan de salle de Find Your Table dans le tableau de bord MyGala : les invités pas encore placés à gauche, et des tables rondes qui se remplissent à mesure qu’on y glisse les invités', caption: 'Le plan de salle : glissez les invités de « Non placés » vers une table et regardez les places se remplir. (Capture en anglais; le tableau de bord existe aussi en français.)', width: 1920, height: 911 },
          { type: 'p', text: 'Les accompagnateurs et les enfants s’assoient avec la personne qui les a invités : vous placez chaque invitation une seule fois. Si deux invités portent le même nom, on leur demande leur nom complet. La page de recherche s’affiche dans la langue de votre événement (français, anglais ou espagnol), et si votre page est protégée par un mot de passe, vos invités le tapent d’abord.' },
          { type: 'try', text: 'Créez votre page gratuite et commencez à placer vos invités', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'prix',
        blocks: [
          { type: 'p', text: 'Bâtir votre liste d’invités et placer tout le monde est gratuit. Pour que vos invités puissent chercher leur table, il vous faut **Find Your Table, offert seul à 9,99 $ CA**, ou [MyGala Live Party](/live-party) (49,99 $ CA), qui l’inclut avec le diaporama photo, les demandes de chansons et toutes les autres fonctions payantes. Dans les deux cas, c’est un seul paiement pour une page d’événement, pour 12 mois, sans abonnement. Si vous commencez avec Find Your Table et passez ensuite à Live Party, le montant payé est déduit.' },
        ],
      },
    ],
    faqs: [
      { q: 'Comment les invités trouvent-ils leur table à un mariage ?', a: 'Habituellement avec un plan de table imprimé, des cartes d’escorte ou un plan de table à code QR. Avec un plan à code QR, les invités scannent une affiche à l’entrée avec l’appareil photo de leur téléphone, tapent leur nom et voient leur table.' },
      { q: 'Mes invités ont-ils besoin d’une appli ?', a: 'Pas avec MyGala. Ils scannent le code avec l’appareil photo de leur téléphone et la page s’ouvre dans leur navigateur. Rien à installer, aucun compte à créer.' },
      { q: 'Les invités peuvent-ils voir où tout le monde est assis ?', a: 'Non. Ils ne voient que les noms qui correspondent à ce qu’ils tapent, avec leurs tables. Si trop de noms correspondent, personne n’est affiché tant qu’ils n’ont pas tapé leur nom complet.' },
      { q: 'Et si je change une table après avoir imprimé l’affiche ?', a: 'Rien à faire. L’affiche ouvre toujours le placement le plus récent : vous pouvez déplacer vos invités jusqu’à leur arrivée.' },
      { q: 'Et les invités sans téléphone intelligent ?', a: 'Gardez une copie imprimée de votre liste avec votre coordonnatrice ou à la table d’accueil. La plupart utiliseront leur téléphone, et les quelques autres n’auront qu’à demander.' },
      { q: 'Combien coûte un plan de table à code QR sur MyGala ?', a: 'Find Your Table coûte 9,99 $ CA seul, ou est inclus dans MyGala Live Party (49,99 $ CA). Les deux sont un seul paiement pour une page d’événement, pour 12 mois. Placer vos invités est gratuit; seule la recherche par les invités en a besoin.' },
    ],
    related: ['find-your-table', 'invitations', 'guest-photo-qr-code', 'live-photo-slideshow'],
    cta: { title: 'Oubliez le plan de table imprimé', text: 'Créez votre page gratuite, placez vos invités en quelques minutes et mettez une seule affiche à code QR à l’entrée.' },
  },
  {
    slug: 'photos-des-invites-sur-ecran',
    en: 'how-to-show-guest-photos-on-a-screen',
    seo: {
      title: 'Comment afficher les photos de vos invités sur un écran à votre mariage',
      description: 'Affichez sur un téléviseur ou un projecteur les photos que prennent vos invités pendant la fête : comment fonctionne un diaporama en direct et comment l’installer en quelques minutes.',
      keywords: ['photos des invités sur écran mariage', 'diaporama photo en direct', 'diaporama des invités au mariage', 'mur de photos projecteur', 'partager des photos avec un code QR mariage', 'écran photo fête'],
    },
    eyebrow: 'Photos des invités',
    title: 'Comment afficher les photos de vos invités sur un écran à votre événement',
    lead: 'Vos invités prennent des centaines de photos à votre événement, et la plupart restent dans leur téléphone. Un diaporama en direct les met sur le grand écran pendant que la fête bat son plein : un invité prend une photo, la partage, et quelques secondes plus tard toute la salle la voit. Voici comment ça marche et comment l’installer.',
    summary: 'Comment fonctionne un diaporama photo en direct et comment afficher les photos de vos invités sur un écran en quelques minutes.',
    cardImage: '/images/blog/photo-slideshow-how-it-works-fr.jpg',
    cardAlt: 'Un invité partage une photo depuis son téléphone et elle passe quelques secondes plus tard sur un écran, marquée « Tout juste partagée »',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/photo-slideshow-how-it-works-fr.svg', alt: 'Un invité scanne la carte à code QR de sa table et partage une photo depuis son téléphone. Quelques secondes plus tard, elle passe à l’écran, marquée « Tout juste partagée », avec le message d’un invité dans le coin', caption: 'Une photo de la piste de danse, à l’écran quelques secondes plus tard.' },
          { type: 'p', text: 'Un diaporama en direct fait deux choses à la fois. Il donne à la salle quelque chose à regarder pendant le souper et entre les discours, et il pousse vos invités à partager leurs photos avec vous, parce qu’ils veulent les voir à l’écran. À la fin de la soirée, vous avez les photos de tous les téléphones de la salle.' },
        ],
      },
      {
        heading: 'Vos options',
        id: 'options',
        blocks: [
          { type: 'h3', text: 'Un diaporama préparé d’avance' },
          { type: 'p', text: 'Des photos de vous deux, ou de la personne fêtée, montées à l’avance. C’est touchant, mais ça ne peut rien montrer de la journée elle-même.' },
          { type: 'h3', text: 'Un album partagé diffusé à la télé' },
          { type: 'p', text: 'Les invités ajoutent leurs photos à un album partagé, et quelqu’un le diffuse à la télé. Ça peut marcher, mais les invités ont besoin de la bonne appli ou du bon compte, et les nouvelles photos n’apparaissent pas toujours tant que personne ne relance le diaporama.' },
          { type: 'h3', text: 'Un photomaton' },
          { type: 'p', text: 'Très amusant, mais facturé par événement, il ne montre que ses propres photos, et il demande de l’espace et du personnel.' },
          { type: 'h3', text: 'Un diaporama en direct depuis votre page' },
          { type: 'p', text: 'Vos invités partagent depuis leur propre téléphone, sans appli, et les nouvelles photos passent à l’écran en quelques secondes. C’est ce que fait le [diaporama photo en direct](/features/live-photo-slideshow) de MyGala.' },
        ],
      },
      {
        heading: 'Comment fonctionne le diaporama de MyGala',
        id: 'fonctionnement',
        blocks: [
          {
            type: 'list',
            items: [
              '**Vos invités partagent depuis leur téléphone.** Ils scannent une carte à code QR sur les tables (ou le code QR dans le coin de l’écran) et téléversent leurs photos depuis leur navigateur. Sans appli ni compte.',
              '**Les nouvelles photos passent en premier.** Chaque nouvelle photo est marquée **Tout juste partagée**, puis rejoint la boucle. Le diaporama vérifie s’il y a de nouvelles photos toutes les quelques secondes.',
              '**Les messages du mur.** Vos invités peuvent aussi laisser un court message, et les messages défilent dans le coin de l’écran par-dessus les photos.',
              '**Chaque photo est bien cadrée.** Les photos verticales prises au téléphone s’affichent sur une copie floue d’elles-mêmes, sans recadrage maladroit.',
              '**Vous gardez le contrôle.** Supprimez une photo dans votre tableau de bord et elle quitte l’écran en quelques secondes.',
            ],
          },
          { type: 'screenshot', src: '/images/features/live-photo-slideshow.webp', alt: 'Le diaporama photo en direct de MyGala affichant une photo de mariage en plein écran, avec les noms du couple dans le coin et un code QR invitant les invités à partager leurs photos', caption: 'Sur l’écran de la salle : chaque photo remplit l’écran, et le code QR invite tout le monde à ajouter les siennes.', width: 1600, height: 900 },
        ],
      },
      {
        heading: 'Comment l’installer sur place',
        id: 'installation',
        blocks: [
          { type: 'image', src: '/images/blog/photo-slideshow-setup-fr.svg', alt: 'Ouvrez le lien du diaporama sur un portable branché au téléviseur par HDMI, appuyez sur F pour le plein écran et laissez-le tourner toute la soirée', caption: 'Un portable et un câble HDMI suffisent. Le navigateur d’une télé intelligente fonctionne aussi.' },
          {
            type: 'checklist',
            items: [
              'Activez **Photos des invités** sur votre page et imprimez les cartes à code QR pour les tables.',
              'Choisissez **Diaporama photo** dans votre tableau de bord et copiez le lien.',
              'Sur le portable branché au téléviseur ou au projecteur (ou dans le navigateur d’une télé intelligente), ouvrez le lien et appuyez sur **F** pour le plein écran.',
              'Laissez-le tourner. Mettez en pause, revenez en arrière ou avancez avec la barre d’espace et les flèches, et choisissez 5, 8 ou 12 secondes par photo.',
            ],
          },
          { type: 'note', text: 'Avant le jour J, testez-le sur le Wi-Fi de la salle, branchez le portable sur le secteur et demandez à votre DJ ou à l’animateur de mentionner les cartes à code QR une fois. Cette seule annonce fait toute la différence.' },
          { type: 'try', text: 'Créez votre page gratuite et activez Photos des invités', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'prix',
        blocks: [
          { type: 'p', text: 'Photos des invités est gratuit sur toutes les pages MyGala, jusqu’à 50 photos. Le diaporama en direct et le mur de messages sont **offerts seuls à 9,99 $ CA**, ou inclus dans [MyGala Live Party](/live-party) (49,99 $ CA), qui fait aussi passer la limite à 500 photos et ajoute une page de souvenirs avec les photos et les messages de tous après l’événement. Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
          { type: 'p', text: 'Vous pouvez ouvrir le diaporama et l’essayer avant de payer. Vous seul le voyez tant que votre page n’a pas le diaporama.' },
        ],
      },
    ],
    faqs: [
      { q: 'Comment afficher les photos de mes invités sur une télé à mon mariage ?', a: 'Avec un diaporama photo en direct. Avec MyGala, vos invités partagent leurs photos depuis leur téléphone en scannant un code QR, et vous ouvrez le lien du diaporama sur un portable branché au téléviseur ou dans le navigateur de la télé elle-même. Les nouvelles photos apparaissent en quelques secondes.' },
      { q: 'Mes invités doivent-ils télécharger une appli ?', a: 'Non. Ils scannent le code QR avec l’appareil photo de leur téléphone et téléversent leurs photos depuis le navigateur, sans appli ni compte.' },
      { q: 'De quoi ai-je besoin sur place ?', a: 'D’un écran, d’une connexion Internet, et soit d’un portable avec un câble HDMI, soit d’une télé intelligente avec un navigateur.' },
      { q: 'Puis-je retirer une photo pendant la fête ?', a: 'Oui. Supprimez-la dans Photos des invités depuis votre tableau de bord et elle quitte le diaporama en quelques secondes, sans le relancer.' },
      { q: 'Combien de photos peut-il afficher ?', a: 'Toutes les photos de votre mur de photos : jusqu’à 50 sur une page gratuite, ou jusqu’à 500 avec MyGala Live Party.' },
      { q: 'Combien coûte le diaporama photo en direct ?', a: 'Le diaporama et le mur de messages coûtent 9,99 $ CA seuls, ou sont inclus dans MyGala Live Party (49,99 $ CA). Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
    ],
    related: ['live-photo-slideshow', 'guest-photo-qr-code', 'find-your-table', 'livestream'],
    cta: { title: 'Mettez les photos de vos invités sur grand écran', text: 'Créez votre page gratuite, activez Photos des invités et diffusez-les en direct à votre fête.' },
  },
  {
    slug: 'demandes-de-chansons-mariage',
    en: 'wedding-song-requests',
    seo: {
      title: 'Comment recueillir les demandes de chansons des invités de votre mariage',
      description: 'Comment recueillir les demandes de chansons des invités de votre mariage ou de votre fête, les laisser voter et donner à votre DJ une liste en direct triée par popularité.',
      keywords: ['demandes de chansons mariage', 'chansons demandées par les invités', 'liste de chansons pour le DJ', 'demandes spéciales DJ mariage', 'playlist de mariage avec les invités', 'voter pour les chansons fête'],
    },
    eyebrow: 'Musique',
    title: 'Comment recueillir les demandes de chansons de vos invités (et les transmettre au DJ)',
    lead: 'Rien ne remplit une piste de danse comme une chanson que quelqu’un a demandée. Le secret, c’est de recueillir les demandes d’une façon que votre DJ peut vraiment utiliser : une seule liste, les favorites en haut, qui suit le rythme de la soirée. Voici comment faire, d’une question gratuite dans votre formulaire de réponse jusqu’à une liste en direct que votre DJ peut suivre.',
    summary: 'Recueillez les demandes de chansons de vos invités, laissez-les voter et donnez à votre DJ une liste en direct triée par votes.',
    cardImage: '/images/blog/song-requests-how-it-works-fr.jpg',
    cardAlt: 'Les invités demandent des chansons sur leur téléphone, votent avec des cœurs, et le DJ voit une file triée par votes',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/song-requests-how-it-works-fr.svg', alt: 'Les invités demandent des chansons sur la page de l’événement, tout le monde vote avec des cœurs, et le DJ voit une file privée triée par votes, avec un bouton « Jouée »', caption: 'Les invités demandent, tout le monde vote, et votre DJ joue les préférées.' },
          { type: 'p', text: 'Demander des chansons à vos invités les fait se sentir partie prenante de la soirée, et ça dit à votre DJ ce que votre monde aime vraiment. Le plus dur, c’est la liste : les demandes sur des serviettes de table, par texto ou criées à la cabine sont difficiles à suivre.' },
        ],
      },
      {
        heading: 'Les façons de recueillir les demandes de chansons',
        id: 'options',
        blocks: [
          { type: 'h3', text: 'Des cartes sur les tables' },
          { type: 'p', text: 'Classique et charmant, mais quelqu’un doit ramasser les cartes et les apporter au DJ, et on ne voit pas quelles chansons beaucoup d’invités veulent.' },
          { type: 'h3', text: 'Une question dans votre formulaire de réponse' },
          { type: 'p', text: 'Demandez « Quelle chanson vous fait danser ? » quand vos invités répondent. Sur MyGala, c’est **gratuit** : activez la question de la chanson dans **Invités et réponses**, et chaque réponse arrive dans votre liste de demandes, prête à transmettre à votre DJ.' },
          { type: 'h3', text: 'Une liste de demandes en direct sur votre page' },
          { type: 'p', text: 'Vos invités demandent des chansons sur votre page avant et pendant la fête, votent pour celles des autres, et votre DJ suit la liste en direct. C’est **Demandes de chansons** de MyGala.' },
        ],
      },
      {
        heading: 'Comment fonctionnent les demandes de chansons',
        id: 'fonctionnement',
        blocks: [
          {
            type: 'list',
            items: [
              '**Les invités demandent.** Sur votre page, ils tapent une chanson et l’artiste, avec des suggestions pendant qu’ils tapent, et ajoutent leur nom.',
              '**Tout le monde vote.** Les invités touchent un cœur sur les chansons qu’ils veulent entendre. Chaque invité a un vote par chanson : les favorites montent en tête.',
              '**Votre DJ reçoit une file en direct.** Envoyez à votre DJ un lien privé : il montre toutes les demandes triées par votes et se met à jour toutes les quelques secondes, sur une tablette, un téléphone ou un portable.',
              '**Les chansons jouées descendent.** Votre DJ touche **Jouée** et la chanson passe en bas : la liste montre toujours ce qui s’en vient.',
              '**Vous voyez tout.** Toutes les demandes sont dans votre tableau de bord, et vous pouvez retirer celles que vous préférez ne pas entendre.',
            ],
          },
          { type: 'note', text: 'Vous avez une liste de chansons à ne pas jouer ? Donnez-la à votre DJ avec le lien. Votre DJ voit toutes les demandes et choisit ce qui convient à chaque moment.' },
        ],
      },
      {
        heading: 'Comment l’activer',
        id: 'comment',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Choisissez **Demandes de chansons** dans votre tableau de bord et activez la section.',
              'Partagez votre page. Vos invités peuvent demander et voter quand ils veulent avant la fête, et pendant.',
              'Copiez le **lien du DJ** dans Demandes de chansons et envoyez-le à votre DJ ou à votre groupe.',
              'Le soir venu, votre DJ ouvre le lien et joue les préférées.',
            ],
          },
          { type: 'try', text: 'Créez votre page gratuite avec une question de chanson dans le formulaire de réponse', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Combien ça coûte',
        id: 'prix',
        blocks: [
          { type: 'p', text: 'La question de la chanson dans votre formulaire de réponse est gratuite. La section de demandes avec les votes et le lien du DJ est **offerte seule à 5,99 $ CA**, ou incluse dans [MyGala Live Party](/live-party) (49,99 $ CA), avec le diaporama photo, Find Your Table et toutes les autres fonctions payantes. Les deux sont un seul paiement pour une page d’événement, pour 12 mois. Avec Live Party, les chansons les plus votées apparaissent aussi sur votre page de souvenirs après l’événement.' },
        ],
      },
    ],
    faqs: [
      { q: 'Comment recueillir les demandes de chansons des invités de mon mariage ?', a: 'Posez une question sur la chanson dans votre formulaire de réponse, mettez des cartes sur les tables, ou utilisez une liste de demandes en direct sur votre page. Avec Demandes de chansons de MyGala, vos invités demandent et votent sur votre page, et votre DJ suit une liste en direct triée par votes.' },
      { q: 'Y a-t-il une façon gratuite de recueillir les demandes de chansons ?', a: 'Oui. Sur MyGala, activez la question de la chanson dans Invités et réponses : vos invités suggèrent une chanson en répondant, et vous voyez toutes les réponses dans votre tableau de bord pour les transmettre à votre DJ.' },
      { q: 'Mon DJ a-t-il besoin d’un compte ou d’une appli ?', a: 'Non. Votre DJ ouvre un lien privé dans n’importe quel navigateur. Il montre toutes les demandes triées par votes et se met à jour tout seul.' },
      { q: 'Les invités peuvent-ils voter plus d’une fois ?', a: 'Chaque invité a un vote par chanson : la liste reflète ce que la salle veut vraiment.' },
      { q: 'Puis-je retirer une demande ?', a: 'Oui. Supprimez n’importe quelle demande dans Demandes de chansons depuis votre tableau de bord.' },
      { q: 'Combien coûtent les demandes de chansons ?', a: 'La question de la chanson dans le formulaire de réponse est gratuite. La section de demandes avec les votes et le lien du DJ coûte 5,99 $ CA seule, ou est incluse dans MyGala Live Party (49,99 $ CA). Les deux sont un seul paiement pour une page d’événement, pour 12 mois.' },
    ],
    related: ['live-photo-slideshow', 'find-your-table', 'invitations', 'guest-photo-qr-code'],
    cta: { title: 'Remplissez votre piste de danse', text: 'Créez votre page gratuite, demandez une chanson à vos invités quand ils répondent et donnez à votre DJ une liste de demandes en direct.' },
  },
  {
    slug: 'organiser-une-fete-anniversaire-au-canada',
    en: 'how-to-plan-a-birthday-party-in-canada',
    seo: {
      title: 'Comment organiser une fête d’anniversaire au Canada (liste complète)',
      description: 'Comment organiser une fête d’anniversaire au Canada : une liste sur 6 semaines, un budget simple, la fête des deux dollars, les allergies et où acheter des articles de fête pas chers.',
      keywords: ['organiser une fête d’anniversaire', 'liste fête d’anniversaire', 'articles de fête Canada', 'fête d’enfant Canada', 'fête des deux dollars', 'budget fête d’anniversaire', 'invitations d’anniversaire'],
    },
    eyebrow: 'Anniversaires',
    title: 'Comment organiser une fête d’anniversaire au Canada',
    lead: 'Une belle fête d’anniversaire, c’est surtout une question de timing : réserver la salle tôt, inviter au bon moment, commander le gâteau à temps et acheter là où ça coûte le moins. Ce guide vous accompagne de six semaines avant jusqu’à la dernière bougie, avec des conseils canadiens que la plupart des guides oublient.',
    summary: 'Une liste sur 6 semaines, un budget simple, la fête des deux dollars, les allergies et où acheter des articles de fête au Canada pour moins cher.',
    cardImage: '/images/themes/balloons/celebration-1.jpeg',
    cardAlt: 'Des enfants coiffés de chapeaux de fête autour d’une table d’anniversaire avec un gâteau et des ballons',
    published: '2026-12-01',
    readMinutes: 9,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Qu’il s’agisse d’un premier anniversaire, d’un pyjama-party, d’un « sweet 16 » ou d’un 70e avec toute la famille, les étapes sont les mêmes. Commencez en haut de la liste et descendez; si vous avez moins de temps, passez plus vite sur les premières étapes plutôt que de les sauter.' },
        ],
      },
      {
        heading: 'La liste de votre fête d’anniversaire',
        id: 'liste',
        blocks: [
          { type: 'h3', text: '6 semaines avant' },
          { type: 'checklist', items: [
            'Fixez votre budget et un nombre approximatif d’invités',
            'Choisissez la date et les heures de début et de fin; pour les jeunes enfants, une heure et demie à deux heures suffisent',
            'Réservez la salle de fête, surtout pour les fins de semaine, les congés et les mois d’hiver',
            'Choisissez un thème, si vous en voulez un',
            'Réservez l’animateur, le jeu gonflable ou toute activité qui demande une réservation',
          ] },
          { type: 'h3', text: '3 à 4 semaines avant' },
          { type: 'checklist', items: [
            'Envoyez les invitations avec une date limite de réponse environ une semaine avant la fête; une [page d’anniversaire](/fr) gratuite recueille les réponses pour vous',
            'Demandez les allergies et les besoins alimentaires dans la réponse',
            'Commencez à acheter ce qui ne se périme pas : vaisselle jetable, décorations, cadeaux-souvenirs',
            'Commandez les ballons à l’hélium, si vous en voulez (voir le conseil sur l’hélium plus bas)',
          ] },
          { type: 'h3', text: '1 semaine avant' },
          { type: 'checklist', items: [
            'Commandez le gâteau (Costco demande au moins une journée d’avance; les pâtisseries, souvent plus)',
            'Relancez les invités qui n’ont pas répondu',
            'Planifiez le repas et faites la liste d’épicerie pour le nombre final',
            'Planifiez le déroulement : arrivée, activité, repas, gâteau, cadeaux ou jeux, au revoir',
            'Demandez à un ami ou à un proche de vous aider le jour même',
          ] },
          { type: 'h3', text: 'La veille et le jour J' },
          { type: 'checklist', items: [
            'Achetez la nourriture fraîche, la glace et les boissons',
            'Remplissez les sacs-surprises et installez les décorations la veille',
            'Chargez votre téléphone ou votre appareil photo; apportez les bougies, un briquet et un couteau à gâteau',
            'Installez un sac à ordures et un sac de recyclage avant l’arrivée des invités',
            'Envoyez un rappel avec l’adresse, le stationnement et quoi apporter',
          ] },
          { type: 'image', src: '/images/themes/balloons/celebration-5.jpeg', alt: 'Une grand-mère et la famille autour d’un garçon qui souffle les bougies de son gâteau d’anniversaire', caption: 'Les mêmes étapes valent pour un premier anniversaire comme pour un 70e.' },
        ],
      },
      {
        heading: 'Les invités et les invitations',
        id: 'invitations',
        blocks: [
          { type: 'p', text: '**Combien inviter.** Pour les jeunes enfants, une règle populaire est l’âge de l’enfant plus un : cinq invités pour un enfant de quatre ans. La fête reste calme et le budget, petit. Pour une fête avec toute la classe, vérifiez si l’école demande d’inviter tout le monde quand les invitations sont distribuées sur place.' },
          { type: 'p', text: '**Quand envoyer les invitations.** Trois à quatre semaines d’avance laissent aux familles le temps de s’organiser, et une date limite de réponse une semaine avant la fête vous permet de commander le gâteau et d’acheter la nourriture pour le bon nombre. Vous pouvez [créer une invitation d’anniversaire](/design-your-party-invitation) gratuitement et l’envoyer par texto ou par courriel.' },
          { type: 'p', text: '**Quoi indiquer.** La date, les heures de début et de fin, l’adresse et le stationnement, quoi porter ou apporter (maillot de bain, vêtements chauds pour une fête dehors l’hiver), si les parents doivent rester, les souhaits de cadeaux ou la fête des deux dollars, et comment répondre.' },
          { type: 'note', text: 'Une [page d’anniversaire](/fr) gratuite réunit tout ça dans un seul lien à envoyer aux parents par texto ou par courriel. Les invités répondent depuis leur téléphone, vous signalent leurs allergies et reçoivent un rappel automatique avant la fête.' },
          { type: 'templates', slugs: ['sprinkles', 'balloons', 'fun-party', 'alegria'] },
        ],
      },
      {
        heading: 'Un budget d’anniversaire simple',
        id: 'budget',
        blocks: [
          { type: 'p', text: 'Partez d’un total, divisez-le par le nombre d’invités pour obtenir un montant par invité, puis répartissez-le à peu près ainsi :' },
          { type: 'list', items: [
            '**Nourriture, boissons et gâteau :** environ 35 à 40 %',
            '**Salle ou activité :** environ 25 à 30 % (presque rien pour une fête à la maison ou au parc)',
            '**Décorations et vaisselle :** environ 15 %',
            '**Cadeaux-souvenirs ou sacs-surprises :** environ 10 %',
            '**Un coussin pour les extras oubliés :** environ 10 %',
          ] },
          { type: 'p', text: 'N’oubliez pas que les prix en tablette sont avant taxes. Selon votre province, la TPS, la TVH ou la taxe provinciale ajoutent de 5 à 15 % à la caisse, ce qui compte sur une grosse commande.' },
        ],
      },
      {
        heading: 'Où acheter des articles de fête au Canada',
        id: 'achats',
        blocks: [
          { type: 'p', text: 'La plupart économisent le plus en combinant les magasins : l’essentiel au magasin à un dollar, les articles thématiques dans un magasin de fête, le gâteau dans un club-entrepôt et les bonbons en vrac. Les prix et les promotions changent souvent : vérifiez-les avant d’y aller.' },
          { type: 'h3', text: 'Dollarama : l’essentiel au plus bas prix' },
          { type: 'p', text: 'Pour les assiettes, verres, serviettes, nappes en plastique, ballons, banderoles, sacs-cadeaux et petits souvenirs, Dollarama est difficile à battre : la plupart des articles de fête coûtent entre environ 1,25 $ et 5 $, et un sac de ballons en latex tourne autour de 1,50 $. Magasinez une ou deux semaines d’avance, car les couleurs et les thèmes populaires partent vite, et prenez quelques assiettes et verres de plus.' },
          { type: 'h3', text: 'Party City Canada : thèmes, ballons et argent Canadian Tire' },
          { type: 'p', text: 'Party City a fermé ses magasins aux États-Unis, mais pas ceux du Canada : au Canada, Party City appartient à Canadian Tire et reste ouvert, et beaucoup de magasins Canadian Tire offrent aussi des articles Party City. C’est l’endroit pour les thèmes de personnages sous licence, les ballons chiffres et les grandes décorations.' },
          { type: 'list', items: [
            '**Accumulez de l’argent Canadian Tire :** présentez votre carte ou l’appli Triangle à la caisse.',
            '**Surveillez les jours bonis Triangle,** où les gros achats donnent une carte promotionnelle ou plus d’argent CT.',
            '**Gardez votre reçu :** Party City Canada accepte les retours et les échanges dans les 90 jours avec le reçu original, pratique pour les paquets non ouverts.',
          ] },
          { type: 'image', src: '/images/themes/balloons/celebration-4.jpeg', alt: 'Des enfants qui crient de joie à une table de fête sous un plafond de ballons et de banderoles colorés', caption: 'Combinez les magasins : l’essentiel au magasin à un dollar, le thème au magasin de fête.' },
          { type: 'h3', text: 'Costco : un grand gâteau pour moins cher' },
          { type: 'p', text: 'Un gâteau en plaque de Costco nourrit une foule pour bien moins cher que la plupart des pâtisseries. Au Canada, on le commande en personne à la boulangerie de l’entrepôt, sur un formulaire papier : impossible de commander par l’appli ou par téléphone. Prévoyez au moins 24 heures d’avance, plus pour une fête le samedi, et confirmez le prix et l’heure de cueillette à votre entrepôt. Il faut être membre Costco, ou qu’un membre aille le chercher pour vous.' },
          { type: 'h3', text: 'Bulk Barn : des bonbons pour les sacs-surprises' },
          { type: 'p', text: 'Pour les sacs-surprises et la table de bonbons, achetez exactement ce qu’il vous faut dans les bacs en vrac. Le programme de contenants réutilisables de Bulk Barn vous permet d’apporter vos propres pots ou contenants propres : la caissière les pèse vides et vous ne payez que ce qu’il y a dedans. Les sacs en plastique ou en papier ne comptent pas comme contenants réutilisables, et ce que vous mettez dans votre contenant est vendu tel quel. Vous oubliez vos contenants ? Ils vendent des pots vides.' },
          { type: 'h3', text: 'Michaels : décorations et bricolage' },
          { type: 'p', text: 'Michaels offre des milliers d’articles de fête et de ballons dans des dizaines de thèmes, et tout pour fabriquer vos banderoles et centres de table. Prenez les coupons dans l’appli Michaels ou dans leurs courriels plutôt qu’en magasin, et lisez les conditions : habituellement un coupon par article. Les membres du programme de récompenses ont aussi un rabais d’anniversaire, à utiliser si votre propre mois d’anniversaire tombe pendant vos achats.' },
          { type: 'h3', text: 'Commandez en ligne tôt' },
          { type: 'p', text: 'Amazon.ca et Walmart.ca sont utiles pour des ensembles thématiques précis et des banderoles personnalisées, mais ne laissez pas les commandes en ligne à la dernière semaine, surtout en novembre et en décembre, quand les livraisons ralentissent.' },
          { type: 'note', text: '**Le conseil sur l’hélium.** Une pénurie mondiale d’hélium a fait grimper son prix depuis le printemps 2026, et certaines boutiques de ballons au Canada ont cessé de gonfler à l’hélium. Si les ballons à l’hélium comptent pour vous, commandez-les tôt et confirmez quelques jours avant. Sinon, une guirlande ou une arche de ballons gonflés à l’air coûte moins cher, se prépare des jours d’avance et dure bien plus longtemps que les ballons en latex à l’hélium, qui flottent souvent moins d’une journée.' },
          { type: 'h3', text: 'Cinq autres façons de dépenser moins' },
          { type: 'list', items: [
            '**Achetez des décorations réutilisables :** une banderole en tissu, une affiche « Bonne fête » et des nappes durent des années de fêtes.',
            '**Consultez les groupes Buy Nothing et Facebook Marketplace** pour des décorations, des toiles de fond et des costumes de fêtes récentes.',
            '**Louez une salle dans un centre communautaire :** beaucoup de centres récréatifs municipaux louent des salles bien moins cher que les salles privées; réservez tôt pour les fins de semaine d’hiver.',
            '**Misez sur un seul plat vedette** (pizza, tacos, bar à coupes glacées) plutôt qu’un long menu.',
            '**Oubliez les sacs-surprises,** ou offrez un seul petit cadeau utile : un livre, une trousse de bricolage ou des graines à planter.',
          ] },
        ],
      },
      {
        heading: 'La fête des deux dollars',
        id: 'fete-des-deux-dollars',
        blocks: [
          { type: 'p', text: 'La fête des deux dollars (« toonie party ») est une solution canadienne aux cadeaux emballés : les invités apportent une ou deux pièces de 2 $ au lieu d’un cadeau. Souvent, une pièce va à quelque chose que l’enfant fêté veut vraiment, et l’autre à un organisme qu’il choisit. Les parents dépensent moins, il y a moins à emballer et moins de déchets, et l’enfant apprend un peu à épargner et à donner.' },
          { type: 'p', text: 'Indiquez-le gentiment sur l’invitation, par exemple : « Pas de cadeaux, s’il vous plaît ! C’est une fête des deux dollars : si vous le souhaitez, apportez deux pièces de 2 $, une pour le nouveau vélo de Maya et une pour le refuge pour animaux du quartier. » Parlez-en d’abord avec votre enfant, car les plus jeunes peuvent regretter le plaisir de déballer.' },
          { type: 'image', src: '/images/themes/balloons/celebration-3.jpeg', alt: 'Des enfants portant de drôles de lunettes de fête à une table avec des cadeaux emballés et des ballons', caption: 'La fête des deux dollars remplace les cadeaux emballés par deux pièces de 2 $.' },
        ],
      },
      {
        heading: 'La nourriture, les allergies et le gâteau',
        id: 'nourriture',
        blocks: [
          { type: 'p', text: 'Beaucoup d’écoles et de garderies canadiennes demandent aux familles des collations sans noix : prévoyez-le dès le départ. Demandez les allergies dans la réponse, lisez les étiquettes (les gâteaux de pâtisserie et les bonbons en vrac peuvent contenir des noix ou être préparés à proximité) et identifiez chaque plat à la fête. Gardez une gâterie sans allergènes sous la main pour qu’aucun enfant ne soit mis de côté quand le gâteau arrive.' },
          { type: 'p', text: 'Prévoyez environ deux pointes de pizza ou une portion principale par jeune enfant, un peu plus pour les ados, et servez l’eau avant le jus.' },
          { type: 'image', src: '/images/themes/balloons/celebration-6.jpeg', alt: 'Des enfants coiffés de chapeaux de fête qui attrapent de la pizza à une table d’anniversaire', caption: 'Un seul plat simple garde la fête détendue.' },
          { type: 'try', text: 'Créez gratuitement une page d’anniversaire avec réponses et questions sur les allergies', occasion: 'celebration' },
        ],
      },
    ],
    faqs: [
      { q: 'Combien de temps d’avance faut-il envoyer les invitations d’anniversaire ?', a: 'Trois à quatre semaines avant la fête, avec une date limite de réponse environ une semaine avant. Les familles ont le temps de s’organiser et vous avez un nombre exact pour le gâteau et la nourriture.' },
      { q: 'Combien d’enfants inviter à une fête d’anniversaire ?', a: 'Pour les jeunes enfants, une règle populaire est l’âge de l’enfant plus un : cinq invités pour un enfant de quatre ans. Les plus grands s’amusent souvent bien avec un petit groupe d’amis proches.' },
      { q: 'Qu’est-ce qu’une fête des deux dollars ?', a: 'Une tradition canadienne où les invités apportent une ou deux pièces de 2 $ (des « toonies ») au lieu d’un cadeau emballé. Souvent, l’une va à quelque chose que l’enfant fêté veut et l’autre à un organisme qu’il choisit.' },
      { q: 'Où acheter des articles de fête pas chers au Canada ?', a: 'Dollarama pour l’essentiel comme les assiettes, les verres et les ballons (la plupart entre 1,25 $ et 5 $), Party City Canada pour les thèmes et les ballons chiffres (avec de l’argent Canadian Tire), Bulk Barn pour les bonbons des sacs-surprises et Costco pour un grand gâteau abordable.' },
      { q: 'Combien de temps d’avance commander un gâteau Costco au Canada ?', a: 'Au moins 24 heures d’avance, en personne à la boulangerie de l’entrepôt sur un formulaire papier; au Canada, on ne peut pas commander par l’appli ni par téléphone. Pour une fête la fin de semaine, commandez quelques jours avant et confirmez l’heure de cueillette.' },
      { q: 'Party City est-il encore ouvert au Canada ?', a: 'Oui. Les magasins Party City des États-Unis ont fermé, mais ceux du Canada appartiennent à Canadian Tire et n’étaient pas touchés. Beaucoup de magasins Canadian Tire offrent aussi des articles Party City.' },
    ],
    related: ['invitations', 'event-templates', 'rsvp-meal-choices', 'event-reminder-emails', 'guest-photo-qr-code', 'live-photo-slideshow'],
    cta: { title: 'Créez votre page d’anniversaire gratuite', text: 'Choisissez un thème d’anniversaire, ajoutez la date, l’heure et l’adresse, demandez les allergies et recueillez les réponses, le tout dans un seul lien à envoyer à chaque invité.' },
  },
  {
    slug: 'calculateur-budget-mariage',
    en: 'wedding-budget-calculator',
    seo: {
      title: 'Calculateur de budget de mariage : comment répartir votre budget',
      description: 'Calculateur de budget de mariage gratuit : entrez votre total et votre nombre d’invités, choisissez vos priorités et voyez combien prévoir pour la salle, le repas, les photos, les fleurs et plus.',
      keywords: ['calculateur budget mariage', 'budget de mariage', 'comment faire le budget d’un mariage', 'répartition budget mariage', 'coût d’un mariage par invité', 'combien coûte un mariage'],
    },
    eyebrow: 'Budget de mariage',
    title: 'Calculateur de budget de mariage',
    lead: 'Entrez votre budget total et votre nombre d’invités, et le calculateur le répartit entre chaque poste de votre mariage comme le font la plupart des couples. Choisissez jusqu’à trois priorités pour leur donner plus, ou retirez ce dont vous n’avez pas besoin. Lisez ensuite comment fixer votre montant, où va vraiment l’argent et comment économiser.',
    summary: 'Répartissez votre budget entre la salle, le repas, les photos, les fleurs et plus, selon vos priorités, et voyez comment fixer votre montant et où économiser.',
    cardImage: '/images/guides/free-tools/wedding-budget-calculator.jpg',
    cardAlt: 'Le calculateur de budget de mariage de MyGala montrant un budget de 30 000 $ pour 100 invités réparti entre le repas, la salle, la photo et d’autres postes',
    app: {
      name: 'Calculateur de budget de mariage',
      description: 'Entrez le budget total de votre mariage et votre nombre d’invités, choisissez jusqu’à trois priorités et ce que vous voulez retirer, et obtenez le montant de chaque poste, le coût par invité et un coussin pour les imprévus.',
      category: 'FinanceApplication',
    },
    published: '2026-11-07',
    readMinutes: 8,
    sections: [
      {
        heading: 'Calculateur de budget de mariage',
        blocks: [
          { type: 'tool', tool: 'budget' },
          { type: 'note', text: 'Copiez le lien et envoyez-le à votre partenaire ou à ceux qui participent aux frais. Il s’ouvre avec vos chiffres exacts.' },
        ],
      },
      {
        heading: 'Comment fixer le budget de votre mariage',
        blocks: [
          { type: 'p', text: 'Partez de ce que vous avez, pas de ce que coûtent les mariages. Trois chiffres déterminent votre budget :' },
          { type: 'list', items: [
            '**Ce que vous avez épargné** et pouvez dépenser sans toucher à votre fonds d’urgence.',
            '**Ce que vous pouvez épargner** chaque mois d’ici le mariage.',
            '**Ce que la famille donnera,** si quelqu’un l’offre. Demandez tôt, et demandez si c’est un montant fixe ou pour quelque chose de précis, comme la robe ou le bar.',
          ] },
          { type: 'p', text: 'Additionnez-les : c’est votre total. Décidez ensuite de votre nombre d’invités, car il façonne tout le reste : le repas, les boissons, les chaises, les tables, les faire-part, les cadeaux-souvenirs et souvent la salle se paient par personne.' },
          { type: 'h3', text: 'Le coût par invité' },
          { type: 'p', text: 'Divisez votre budget par votre nombre d’invités pour voir ce que chacun peut coûter, tout compris. Le calculateur affiche ce chiffre en haut. S’il vous semble bas pour le mariage que vous voulez, vous avez deux leviers : un plus gros budget ou une liste d’invités plus courte. Retirer 20 invités économise généralement plus que tout autre changement.' },
          { type: 'note', text: 'Vous ne savez pas combien viendront ? Le [calculateur d’invités](/fr/blog/combien-d-invites-viendront) l’estime groupe par groupe, pour budgéter selon les invités qui seront vraiment là.' },
        ],
      },
      {
        heading: 'Où va l’argent : une répartition type',
        blocks: [
          { type: 'p', text: 'Voici les parts dont part le calculateur, selon ce que les couples du Canada, des États-Unis et du Royaume-Uni déclarent dépenser. Votre mariage sera différent, mais c’est une bonne première ébauche.' },
          { type: 'list', items: [
            '**Repas et boissons : environ 28 %.** Le plus gros poste, et il grossit avec chaque invité. Les forfaits de bar, le service et les pourboires en font partie.',
            '**Salle et location : environ 18 %.** Certaines salles incluent les tables, les chaises et les nappes; d’autres facturent chaque élément.',
            '**Photo et vidéo : environ 12 %.** Les photos, c’est ce qui reste. Beaucoup de couples en font une priorité.',
            '**Tenues et beauté : environ 8 %.** Robe ou habit, retouches, chaussures, coiffure et maquillage.',
            '**Fleurs et décor : environ 8 %.** Les centres de table s’additionnent vite, car il y en a un par table.',
            '**Musique et animation : environ 6 %.** Un DJ ou un groupe, plus la musique de la cérémonie.',
            '**Planificatrice ou coordonnatrice : environ 3 %.** Même une coordonnatrice du jour J vous enlève beaucoup de poids.',
            '**Alliances, gâteau, papeterie, transport, souvenirs et célébrant : environ 12 % au total.**',
            '**Un coussin pour les imprévus : 5 %.** Taxes, frais de livraison, heures supplémentaires et ce que tout le monde oublie.',
          ] },
          { type: 'h3', text: 'N’oubliez pas les taxes et les pourboires' },
          { type: 'p', text: 'Les soumissions omettent souvent les taxes, les frais de service (souvent de 15 à 22 % chez le traiteur) et les pourboires des fournisseurs. Demandez chaque soumission « tout compris », sinon le coussin aura disparu avant le jour du mariage.' },
        ],
      },
      {
        heading: '9 façons d’économiser sur votre mariage',
        blocks: [
          { type: 'list', items: [
            '**Invitez moins de monde.** Chaque invité en moins économise le coût complet par invité.',
            '**Choisissez un vendredi, un dimanche ou la basse saison.** Les salles coûtent souvent bien moins cher en dehors des samedis de mai à octobre.',
            '**Choisissez une salle qui inclut l’essentiel,** comme les tables, les chaises, les nappes et le montage, pour ne pas les louer à part.',
            '**Servez un menu futé.** Le service familial ou les stations coûtent souvent moins qu’un souper servi à l’assiette, et un bar limité (bière, vin et un cocktail signature) coûte moins qu’un bar complet.',
            '**Choisissez des fleurs de saison et plus de verdure.** Demandez à votre fleuriste ce qui est à son meilleur à votre date.',
            '**Déplacez les fleurs de la cérémonie à la réception,** pour ne les payer qu’une fois.',
            '**Passez au numérique pour les « Réservez la date » et les faire-part.** Pas d’impression ni de timbres, et les invités répondent d’un geste. Un [site de mariage](/fr/mariage) réunit tous les détails dans un seul lien.',
            '**Réservez le photographe pour moins d’heures.** La plupart des moments clés se passent en six ou sept heures.',
            '**Laissez tomber ce qui ne manquera à personne.** Les cadeaux-souvenirs, les affiches d’accueil en trop et les housses de chaise sont faciles à retirer.',
          ] },
          { type: 'try', occasion: 'wedding', text: 'Créez gratuitement votre site de mariage et vos faire-part' },
        ],
      },
      {
        heading: 'Votre liste pour le budget de mariage',
        blocks: [
          { type: 'checklist', items: [
            'Entendez-vous sur un total avec votre partenaire et ceux qui contribuent',
            'Faites une première liste d’invités et calculez votre coût par invité',
            'Choisissez vos trois priorités',
            'Mettez 5 % de côté pour les imprévus',
            'Demandez à chaque fournisseur une soumission tout compris, avec taxes et frais de service',
            'Suivez les acomptes et les dates d’échéance au même endroit',
            'Revoyez le budget chaque mois et déplacez l’argent entre les postes à mesure que les soumissions arrivent',
          ] },
        ],
      },
      moreTools('/fr/blog/calculateur-budget-mariage'),
    ],
    faqs: [
      { q: 'Comment répartir le budget de mon mariage ?', a: 'Une répartition courante : environ 28 % pour le repas et les boissons, 18 % pour la salle et la location, 12 % pour la photo et la vidéo, 8 % chacun pour les tenues et les fleurs, 6 % pour la musique, et le reste pour les alliances, la planificatrice, le gâteau, la papeterie, le transport, les souvenirs et le célébrant, avec 5 % gardés comme coussin. Le calculateur de cette page ajuste la répartition selon vos priorités.' },
      { q: 'Quelle est la plus grosse dépense d’un mariage ?', a: 'Le repas et les boissons, suivis de la salle. Ensemble, ils prennent souvent près de la moitié du budget, et les deux augmentent avec le nombre d’invités.' },
      { q: 'Combien coûte un mariage par invité ?', a: 'Ça dépend d’où et de comment vous célébrez. Divisez votre budget total par votre nombre d’invités pour voir votre propre chiffre. Le calculateur l’affiche, avec ce que vous pouvez prévoir pour le repas et les boissons par invité.' },
      { q: 'Quel coussin garder pour les imprévus ?', a: 'Environ 5 % de votre total. Il couvre les taxes, les frais de service, les frais de livraison, les heures supplémentaires et les extras de dernière minute, que presque tous les mariages ont.' },
      { q: 'Que peut-on couper dans le budget d’un mariage ?', a: 'La liste d’invités économise le plus. Ensuite : une date hors saison, une salle qui inclut la location, un bar limité, des fleurs de saison, des faire-part numériques et pas de cadeaux-souvenirs.' },
      { q: 'Qui paie le mariage ?', a: 'Il n’y a plus de règle fixe. Beaucoup de couples paient l’essentiel eux-mêmes, et les familles contribuent souvent un montant précis ou paient quelque chose en particulier. Parlez-en tôt pour que chacun sache à quoi s’attendre.' },
    ],
    related: ['invitations', 'event-templates', 'event-reminder-emails', 'find-your-table', 'guest-photo-qr-code', 'custom-domain'],
    cta: { title: 'Économisez sur les faire-part et la liste d’invités', text: 'Envoyez de magnifiques faire-part numériques, recueillez les réponses et gardez tous les détails sur un site de mariage gratuit.' },
  },
  {
    slug: 'calculateur-date-limite-reponse',
    en: 'rsvp-deadline-calculator',
    seo: {
      title: 'Calculateur de date limite de réponse : quand les invités doivent-ils répondre ?',
      description: 'Calculateur gratuit de date limite de réponse : obtenez votre date limite à partir de la date de votre événement, et quand envoyer les « Réservez la date », les invitations et les rappels.',
      keywords: ['date limite de réponse', 'quand les invités doivent répondre', 'date limite réponse mariage', 'combien de temps d’avance envoyer les faire-part', 'RSVP mariage', 'quand envoyer les invitations'],
    },
    eyebrow: 'Réponses',
    title: 'Calculateur de date limite de réponse',
    lead: 'Choisissez la date de votre événement et dites au calculateur quand votre traiteur ou votre salle a besoin du nombre final. Il fixe votre date limite de réponse, avec le temps de relancer les retardataires, et calcule quand envoyer les « Réservez la date », les invitations et les rappels. Copiez le texte pour votre invitation ou ajoutez toutes les dates à votre agenda.',
    summary: 'Obtenez votre date limite de réponse et quand envoyer les « Réservez la date », les invitations et les rappels, avec un agenda de chaque date.',
    cardImage: '/images/guides/free-tools/rsvp-deadline-calculator.jpg',
    cardAlt: 'Le calculateur de date limite de réponse de MyGala montrant une date limite et un calendrier des « Réservez la date » jusqu’au jour du mariage',
    app: {
      name: 'Calculateur de date limite de réponse',
      description: 'Entrez la date de votre événement, le type d’événement et quand le traiteur a besoin du nombre final, et obtenez la date limite de réponse, les dates d’envoi des « Réservez la date », des invitations et des rappels, le texte pour l’invitation et un fichier d’agenda.',
      category: 'UtilitiesApplication',
    },
    published: '2026-11-07',
    readMinutes: 6,
    sections: [
      {
        heading: 'Calculateur de date limite de réponse',
        blocks: [
          { type: 'tool', tool: 'rsvp' },
          { type: 'note', text: '« Ajouter ces dates à mon agenda » télécharge un fichier qui fonctionne avec Google Agenda, le Calendrier d’Apple et Outlook.' },
        ],
      },
      {
        heading: 'Quand les invités doivent-ils répondre ?',
        blocks: [
          { type: 'p', text: '**Pour la plupart des mariages, 3 à 4 semaines avant la date.** Pour une fête, 1 à 2 semaines. Mais la bonne date limite ne dépend pas du jour du mariage : elle dépend du jour où votre traiteur et votre salle ont besoin du nombre final. Calculez à rebours à partir de là :' },
          { type: 'list', items: [
            '**Vérifiez quand le nombre final est dû.** La plupart des traiteurs le demandent 7 à 14 jours avant; les salles à destination et les hôtels peuvent demander 3 semaines ou plus. C’est dans votre contrat.',
            '**Gardez-vous une semaine avant.** Certains invités manquent toujours la date limite, et il vous faudra quelques jours pour les appeler, puis placer tout le monde sur votre plan de table.',
            '**Évitez les dates limites la fin de semaine.** Un vendredi ou un jour de semaine se retient mieux, et vous pouvez relancer dès le lendemain.',
          ] },
          { type: 'note', text: 'Le calculateur le fait pour vous, et ramène au vendredi précédent une date limite qui tombe la fin de semaine.' },
        ],
      },
      {
        heading: 'Quand envoyer les invitations',
        blocks: [
          { type: 'p', text: 'Vos invités ont besoin d’environ quatre semaines pour répondre. Envoyez les invitations assez tôt pour qu’ils les aient :' },
          { type: 'list', items: [
            '**Mariages :** invitations 6 à 8 semaines avant, « Réservez la date » 6 à 8 mois avant.',
            '**Mariages à destination :** invitations environ 12 semaines avant, « Réservez la date » 9 à 12 mois avant, pour que les invités puissent réserver leur voyage.',
            '**Fêtes et célébrations :** invitations 3 à 4 semaines avant. Le « Réservez la date » est facultatif.',
            '**Galas et événements d’entreprise :** invitations environ 6 semaines avant, « Réservez la date » environ 3 mois avant.',
          ] },
          { type: 'p', text: 'Vous envoyez près des Fêtes ou des vacances ? Ajoutez une semaine ou deux, car les gens sont occupés et en voyage.' },
        ],
      },
      {
        heading: 'Comment formuler la date limite de réponse',
        blocks: [
          { type: 'p', text: 'Restez bref et placez-la là où personne ne peut la manquer : sur l’invitation, la carte-réponse et votre page. Quelques façons de le dire :' },
          { type: 'list', items: [
            '« Prière de répondre avant le vendredi 7 mai »',
            '« Merci de confirmer votre présence avant le 7 mai pour que nous vous gardions une place »',
            '« Une réponse est souhaitée avant le sept mai » (formel)',
            '« Dites-nous d’ici le 7 mai ! » (décontracté)',
          ] },
          { type: 'p', text: 'Ajouter le jour de la semaine rend la date plus facile à retenir. Si vous demandez les choix de menu ou les allergies, dites-le à côté de la date limite.' },
        ],
      },
      {
        heading: 'Obtenir les réponses en retard',
        blocks: [
          { type: 'p', text: 'Comptez de 10 à 20 % d’invités qui manqueront la date limite. C’est normal, et c’est pourquoi la date limite arrive une semaine avant le nombre final. Pour obtenir les réponses plus vite :' },
          { type: 'list', items: [
            '**Rendez la réponse facile.** Répondre en ligne prend quelques secondes à vos invités, depuis n’importe quel téléphone, sans timbre ni enveloppe.',
            '**Envoyez un rappel une semaine avant la date limite.** Sur MyGala, les [rappels par courriel](/features/event-reminder-emails) peuvent partir tout seuls.',
            '**Puis relancez personnellement.** Un texto ou un appel le lendemain de la date limite obtient une réponse presque à tout coup.',
            '**Considérez une absence de réponse comme un non** seulement après avoir essayé de les joindre, et dites-le-leur.',
          ] },
          { type: 'try', text: 'Recueillez les réponses en ligne gratuitement' },
        ],
      },
      moreTools('/fr/blog/calculateur-date-limite-reponse'),
    ],
    faqs: [
      { q: 'Combien de temps avant un mariage fixer la date limite de réponse ?', a: 'Environ 3 à 4 semaines avant le mariage, ou une semaine avant que votre traiteur et votre salle aient besoin du nombre final. Il reste ainsi du temps pour relancer les retardataires et terminer le plan de table.' },
      { q: 'Combien de temps d’avance envoyer les faire-part de mariage ?', a: '6 à 8 semaines avant le mariage, pour que vos invités aient environ quatre semaines pour répondre avant la date limite. Pour un mariage à destination, envoyez-les environ 12 semaines avant.' },
      { q: 'Quelle date limite de réponse pour une fête ?', a: 'Environ 1 à 2 semaines avant, selon quand votre salle ou votre traiteur a besoin du nombre. Envoyez les invitations 3 à 4 semaines avant la fête.' },
      { q: 'Et si des invités ne répondent pas à temps ?', a: 'Contactez-les personnellement le lendemain de la date limite, par texto, appel ou courriel. La plupart ont simplement oublié. Fixer la date limite une semaine avant le nombre final vous en laisse le temps.' },
      { q: 'La date limite peut-elle tomber la fin de semaine ?', a: 'Mieux vaut un jour de semaine, souvent un vendredi. On s’en souvient plus facilement, et vous pouvez relancer les retardataires dès le jour ouvrable suivant.' },
      { q: 'Les invités peuvent-ils répondre en ligne ?', a: 'Oui. Avec une page d’événement ou un site de mariage MyGala, vos invités répondent depuis n’importe quel téléphone ou ordinateur, sans appli ni compte, et vous voyez toutes les réponses et le nombre de personnes au même endroit.' },
    ],
    related: ['invitations', 'event-reminder-emails', 'find-your-table', 'event-templates', 'custom-sections', 'password-protection'],
    cta: { title: 'Toutes les réponses au même endroit', text: 'Envoyez des invitations avec un bouton de réponse, relancez vos invités automatiquement et voyez votre nombre d’invités d’un coup d’œil. C’est gratuit pour commencer.' },
  },
  {
    slug: 'combien-d-invites-viendront',
    en: 'guest-count-planner',
    seo: {
      title: 'Calculateur d’invités : combien d’invités viendront vraiment ?',
      description: 'Calculateur d’invités gratuit : voyez combien d’invités viendront probablement, s’ils entrent dans votre salle, et combien de tables et de repas il vous faut.',
      keywords: ['calculateur d’invités', 'combien d’invités viendront à mon mariage', 'liste d’invités mariage', 'taux de présence mariage', 'combien de personnes inviter à un mariage', 'pourcentage d’invités qui viennent'],
    },
    eyebrow: 'Liste d’invités',
    title: 'Calculateur d’invités',
    lead: 'Tous ceux que vous invitez ne viendront pas, et combien diront oui dépend de qui ils sont et de la distance à parcourir. Indiquez combien de personnes vous invitez dans chaque groupe, et le calculateur estime combien seront là, compare avec votre salle et calcule les tables et le traiteur. Lisez ensuite comment bâtir votre liste d’invités.',
    summary: 'Voyez combien d’invités viendront probablement, s’ils entrent dans votre salle, et combien de tables et de repas prévoir.',
    cardImage: '/images/guides/free-tools/guest-count-planner.jpg',
    cardAlt: 'Le calculateur d’invités de MyGala estimant combien d’invités viendront, avec une jauge de capacité de la salle',
    app: {
      name: 'Calculateur d’invités',
      description: 'Indiquez combien de personnes vous invitez dans chaque groupe (famille, amis, collègues, accompagnateurs, enfants) et la distance qu’elles parcourent, et obtenez le nombre d’invités attendu avec une fourchette probable, les places restantes dans la salle, les tables nécessaires et le coût du traiteur.',
      category: 'UtilitiesApplication',
    },
    published: '2026-11-07',
    readMinutes: 6,
    sections: [
      {
        heading: 'Calculateur d’invités',
        blocks: [
          { type: 'tool', tool: 'guests' },
          { type: 'note', text: 'Prévoyez le haut de la fourchette. Si plus de monde que prévu se présente, vous aurez quand même une place et un repas pour chacun.' },
        ],
      },
      {
        heading: 'Quel pourcentage d’invités vient vraiment ?',
        blocks: [
          { type: 'p', text: 'Pour un mariage local, **environ 75 à 85 % des personnes invitées** disent oui. Le chiffre varie beaucoup selon le groupe, c’est pourquoi le calculateur les demande un par un :' },
          { type: 'list', items: [
            '**Famille proche : environ 95 %.** Ils seront là.',
            '**Amis proches : environ 90 %.**',
            '**Famille élargie : environ 80 %.**',
            '**Autres amis : environ 75 %.**',
            '**Amis de vos parents : environ 70 %.**',
            '**Collègues : environ 60 %.**',
          ] },
          { type: 'h3', text: 'Le voyage change tout' },
          { type: 'p', text: 'Quand les invités doivent prendre l’avion ou réserver un hôtel, moins de gens peuvent venir. Si environ la moitié voyage, prévoyez environ 10 % de oui en moins; pour un mariage à destination, souvent seulement 50 à 70 % viennent. La famille proche fait exception : elle vient presque peu importe la distance.' },
          { type: 'p', text: 'Les dates comptent aussi. Les longues fins de semaine, le cœur de l’hiver et un court préavis font baisser les chiffres, alors qu’un samedi d’été annoncé longtemps d’avance les fait monter.' },
        ],
      },
      {
        heading: 'Comment bâtir votre liste d’invités',
        blocks: [
          { type: 'list', items: [
            '**Partez de votre chiffre.** Votre budget et votre salle fixent une limite. Divisez votre budget par votre coût par invité, et vérifiez la capacité de la salle. Le [calculateur de budget](/fr/blog/calculateur-budget-mariage) affiche votre coût par invité.',
            '**Notez tout le monde d’abord,** puis classez-les en groupes : incontournables, à inviter si possible, et si la place le permet.',
            '**Partagez la liste équitablement.** Une façon courante : la moitié pour le couple et un quart pour chaque famille, ou un tiers chacun.',
            '**Fixez des règles et tenez-vous-y.** Par exemple : pas de collègues que vous ne voyez pas en dehors du travail, des accompagnateurs seulement pour les invités en couple, ou pas d’enfants sauf ceux de la famille. Les règles facilitent les conversations délicates.',
            '**Faites une liste A et une liste B.** Envoyez les invitations de la liste B à mesure que les refus arrivent, au moins 6 semaines avant le mariage pour que ça ne paraisse pas improvisé.',
          ] },
          { type: 'note', text: 'Comptez chaque personne, pas chaque invitation. Une famille de quatre, c’est quatre invités, quatre repas et quatre chaises.' },
        ],
      },
      {
        heading: 'Tables, chaises et traiteur',
        blocks: [
          { type: 'p', text: 'Les tables rondes accueillent habituellement 8 ou 10 personnes. Le calculateur divise le haut probable de votre fourchette par la taille des tables, pour ne pas manquer de places. N’oubliez pas les tables en plus : une table d’honneur ou des mariés, une table des enfants et une pour les repas des fournisseurs si votre contrat les prévoit.' },
          { type: 'p', text: 'Les traiteurs facturent le nombre final que vous leur donnez, même si moins de gens viennent. C’est pourquoi une [date limite de réponse](/fr/blog/calculateur-date-limite-reponse) ferme compte : elle transforme votre estimation en vrai chiffre avant la remise du nombre final.' },
          { type: 'try', text: 'Suivez votre liste d’invités et les réponses gratuitement' },
        ],
      },
      moreTools('/fr/blog/combien-d-invites-viendront'),
    ],
    faqs: [
      { q: 'Quel pourcentage des invités à un mariage viennent ?', a: 'Pour un mariage local, habituellement de 75 à 85 %. La famille et les amis proches viennent plus souvent que les collègues et les connaissances éloignées, et moins de gens viennent quand il faut voyager. Pour un mariage à destination, 50 à 70 % est courant.' },
      { q: 'Combien de personnes inviter pour avoir 100 invités ?', a: 'Pour un mariage local, environ 120 à 130 invitations. Pour un mariage à destination, plus près de 150. Le calculateur de cette page vous donne un chiffre plus précis selon qui vous invitez.' },
      { q: 'Dois-je prévoir pour tous ceux que j’invite ?', a: 'Prévoyez votre salle pour le haut de la fourchette probable, pas pour tout le monde. Si votre salle ne peut accueillir que le nombre de personnes invitées, mieux vaut ne pas inviter plus qu’elle n’en contient.' },
      { q: 'Les accompagnateurs et les enfants comptent-ils comme invités ?', a: 'Oui. Comptez chaque personne qui aura besoin d’une place et d’un repas. Les enfants peuvent avoir un repas moins cher, mais ils ont quand même besoin d’une chaise.' },
      { q: 'Combien d’invités ne répondent pas, en général ?', a: 'Environ 10 à 20 % manquent la date limite. La plupart répondront quand vous les relancerez par texto ou par téléphone.' },
      { q: 'Comment suivre qui vient ?', a: 'Recueillez les réponses en ligne. Sur MyGala, les invités répondent sur votre page d’événement ou votre site de mariage, et vous voyez chaque réponse, le nombre de personnes par invitation et le total au même endroit.' },
    ],
    related: ['invitations', 'find-your-table', 'event-reminder-emails', 'event-templates', 'password-protection', 'guest-photo-qr-code'],
    cta: { title: 'Transformez votre liste d’invités en réponses', text: 'Envoyez des invitations, recueillez les réponses avec le nombre de personnes par invitation et voyez votre vrai nombre d’invités. C’est gratuit pour commencer.' },
  },
  {
    slug: 'palette-de-couleurs-mariage',
    en: 'wedding-colour-palette',
    seo: {
      title: 'Générateur de palettes de couleurs de mariage et guide',
      description: 'Créez la palette de couleurs de votre mariage : choisissez l’un de 20 styles et une couleur que vous aimez, et obtenez des couleurs assorties. Plus : combien de couleurs utiliser et lesquelles coûtent plus cher.',
      keywords: ['palette de couleurs mariage', 'couleurs de mariage', 'générateur de palette mariage', 'comment choisir les couleurs de son mariage', 'agencement de couleurs mariage', 'combien de couleurs pour un mariage'],
    },
    eyebrow: 'Couleurs de mariage',
    title: 'Comment choisir la palette de couleurs de votre mariage',
    lead: 'Vous ne savez pas par où commencer ? Répondez à trois petites questions, choisissez un style et une couleur que vous aimez, et le générateur crée le reste de votre palette. Lisez ensuite ce qu’il faut considérer en premier, combien de couleurs utiliser et lesquelles coûtent plus cher.',
    summary: 'Un générateur de palettes avec 20 styles de mariage, plus ce qu’il faut considérer, combien de couleurs utiliser et lesquelles coûtent plus cher.',
    cardImage: '/images/guides/wedding-colour-palette/palette-generator.jpg',
    cardAlt: 'Une palette de mariage vieux rose, pêche et sauge sur un faire-part pour Emma et Liam et sur cinq robes de demoiselles d’honneur',
    app: {
      name: 'Générateur de palettes de couleurs de mariage',
      description: 'Choisissez un style de mariage et une couleur principale, et obtenez une palette assortie : une deuxième couleur, un accent, de la verdure, un neutre et un métal, avec un aperçu sur un faire-part et des robes de demoiselles d’honneur.',
    },
    published: '2026-10-26',
    readMinutes: 9,
    sections: [
      {
        heading: 'Générateur de palettes de couleurs de mariage',
        blocks: [
          { type: 'palette-tool' },
          { type: 'note', text: 'Copiez le lien de votre palette et envoyez-le à votre partenaire, à votre cortège ou à votre fleuriste. Il s’ouvre avec vos couleurs exactes.' },
        ],
      },
      {
        heading: 'Avant de choisir : 8 choses à considérer',
        blocks: [
          { type: 'p', text: 'Vos couleurs se retrouveront dans vos fleurs, votre cortège, vos faire-part et chaque photo : ça vaut la peine d’y réfléchir un peu. Commencez par ce que vous ne pouvez pas changer, puis ajoutez ce que vous aimez.' },
          { type: 'h3', text: '1. Votre salle' },
          { type: 'p', text: 'Votre salle a déjà des couleurs : le tapis, les murs, les chaises, les rideaux et la vue. Regardez des photos d’autres mariages au même endroit et bâtissez autour de ce que vous ne pouvez pas changer. Une salle de bal au tapis rouge à motifs se battra avec une palette pastel, alors qu’un jardin ou un chapiteau blanc va avec presque tout.' },
          { type: 'h3', text: '2. La saison' },
          { type: 'p', text: 'Chaque saison suggère ses couleurs : pastels au printemps, couleurs vives et bleus l’été, oranges chauds et bordeaux l’automne, tons profonds, argent et vert sapin l’hiver. Vous pouvez aller à contre-saison, mais les fleurs de saison dans vos couleurs sont plus faciles à trouver et coûtent souvent moins cher.' },
          { type: 'h3', text: '3. L’heure et la lumière' },
          { type: 'p', text: 'La lumière du jour montre les couleurs telles qu’elles sont. Le soir, sous des lumières chaudes et des chandelles, les bleus et les violets paraissent plus foncés et les gris peuvent sembler ternes, alors que les couleurs chaudes rayonnent. Si l’essentiel de votre mariage a lieu après la tombée de la nuit, regardez vos couleurs sous une lumière chaude avant de décider.' },
          { type: 'h3', text: '4. L’ambiance recherchée' },
          { type: 'p', text: 'Les couleurs douces et sourdes sont romantiques et détendues. Les couleurs profondes sont formelles et dramatiques. Les couleurs vives sont festives. Décidez d’abord de l’ambiance, et les couleurs seront plus faciles à choisir.' },
          { type: 'h3', text: '5. Votre cortège' },
          { type: 'p', text: 'Votre cortège portera vos couleurs sur presque toutes les photos. Les tons moyens comme le bleu poudré, la sauge, le mauve et le vieux rose vont à la plupart des teints, alors que les teintes très pâles et les couleurs fluo vont à moins de gens. Beaucoup de marques de robes de demoiselles d’honneur offrent les mêmes couleurs dans tous leurs modèles : vérifiez que votre teinte existe avant d’en tomber amoureux.' },
          { type: 'h3', text: '6. Le rendu en photo' },
          { type: 'p', text: 'Vos photos sont ce qui dure le plus longtemps. Les palettes très pâles peuvent disparaître en plein soleil, les couleurs fluo peuvent paraître dures et les très foncées perdent leurs détails le soir. Des tons moyens avec une couleur plus profonde se photographient bien presque partout. Les couleurs à la mode peuvent dater vos photos plus vite que les classiques.' },
          { type: 'h3', text: '7. Votre budget' },
          { type: 'p', text: 'Certaines couleurs demandent plus d’effort à obtenir, surtout en fleurs et en location. Voyez [quelles couleurs coûtent plus cher](#couleurs-et-budget) plus bas.' },
          { type: 'h3', text: '8. Ce que ça représente pour vous' },
          { type: 'p', text: 'Vos couleurs peuvent raconter une histoire : les fleurs de votre premier rendez-vous, l’endroit de la demande, vos origines ou votre équipe préférée. Les couleurs ont aussi un sens dans bien des cultures. Le rouge porte chance aux mariages chinois et indiens, par exemple, alors que le blanc est une couleur de deuil dans certaines traditions. Si vos familles ont des origines différentes, ça vaut la peine de demander.' },
        ],
      },
      {
        heading: 'Combien de couleurs dans une palette de mariage ?',
        blocks: [
          { type: 'p', text: '**De trois à cinq.** La plupart des palettes de mariage ont :' },
          { type: 'list', items: [
            '**Une ou deux couleurs principales,** celles que les invités voient le plus : le cortège, les fleurs, les faire-part.',
            '**Un accent,** par petites touches : rubans, boutonnières, gâteau, affiches.',
            '**Un neutre,** comme l’ivoire, le blanc, la crème ou le gris, pour les nappes, la papeterie et les toiles de fond.',
          ] },
          { type: 'p', text: 'La verdure et les métaux comme l’or, le laiton ou l’argent ne comptent généralement pas comme des couleurs. Ils vont avec tout et unifient la palette.' },
          { type: 'h3', text: 'La règle du 60-30-10' },
          { type: 'p', text: 'Les designers répartissent souvent un espace en environ 60 % d’une couleur, 30 % d’une deuxième et 10 % d’un accent. À un mariage, ça veut souvent dire des nappes et une papeterie surtout neutres, votre couleur principale dans les fleurs et le cortège, et votre accent dans les détails. La barre sous votre palette dans le générateur illustre la même idée.' },
          { type: 'p', text: 'Deux couleurs peuvent être simples et élégantes. Plus de cinq, c’est souvent chargé, sauf si c’est voulu, comme pour un mariage fleurs sauvages ou arc-en-ciel.' },
        ],
      },
      {
        heading: 'Quelles couleurs de mariage coûtent plus cher (et lesquelles moins) ?',
        id: 'couleurs-et-budget',
        blocks: [
          { type: 'p', text: 'Aucune couleur n’est chère en soi, mais certaines demandent des articles plus spécialisés, ou plus de recherche, pour bien les réussir. Voici où vos couleurs pèsent le plus sur votre budget.' },
          { type: 'h3', text: 'Les fleurs' },
          { type: 'p', text: 'Les fleurs blanches, ivoire et rose pâle sont les plus faciles à trouver toute l’année, et la verdure remplit beaucoup d’espace pour peu d’argent. Les vraies fleurs bleues sont rares (surtout le delphinium, l’hortensia et le bleuet), alors les palettes bleues misent souvent sur les rubans et les nappes pour le bleu. Les fleurs très foncées, comme le bordeaux profond ou presque noir, sont limitées et coûtent souvent plus cher, tout comme les fleurs teintes ou peintes. Demandez à votre fleuriste quelles fleurs dans vos couleurs seront de saison à votre date : les fleurs locales de saison coûtent presque toujours moins cher que les importées.' },
          { type: 'h3', text: 'Les nappes et la location' },
          { type: 'p', text: 'Les entreprises de location ont du blanc, de l’ivoire et du noir en grande quantité : c’est généralement le moins cher. Les couleurs spéciales, le velours, les paillettes et les imprimés sont plus rares et coûtent souvent plus cher à louer. Un truc courant : gardez les nappes neutres et ajoutez vos couleurs avec les serviettes et les chemins de table.' },
          { type: 'h3', text: 'Les faire-part et la papeterie' },
          { type: 'p', text: 'Imprimer en couleur coûte à peu près le même prix qu’en noir, mais la dorure à chaud, la typographie en relief, les enveloppes de couleur et les encres spéciales font grimper le prix de chaque pièce. Un [faire-part](/features/invitations) numérique et un site de mariage montrent toute votre palette sans frais supplémentaires : gardez la dorure pour quelques pièces imprimées.' },
          { type: 'h3', text: 'Les tenues du cortège' },
          { type: 'p', text: 'Les robes dans les couleurs standard d’une marque coûtent le moins cher. Les teintures sur mesure, ou l’assortiment d’une teinte exacte entre plusieurs marques, coûtent plus cher et prennent plus de temps. Demander à votre cortège de porter n’importe quelle robe dans votre famille de couleur (n’importe quel vert, par exemple) ménage leur budget et est magnifique en photo.' },
          { type: 'h3', text: 'Le gâteau' },
          { type: 'p', text: 'Le glaçage coloré, les détails peints à la main et les fleurs en sucre ajoutent des heures de travail. Un gâteau blanc ou neutre décoré de quelques fleurs dans vos couleurs est généralement le choix économique.' },
          { type: 'note', text: '**Les couleurs les moins chères sont celles que votre salle a déjà.** Des jardins verts, du bois foncé, des murs blancs ou une vue sur le lac, c’est du décor gratuit : bâtissez votre palette autour et il vous faudra moins de tout le reste.' },
        ],
      },
      {
        heading: 'Comment utiliser votre palette',
        blocks: [
          { type: 'p', text: 'Une fois votre palette choisie, voici où vos couleurs apparaîtront :' },
          { type: 'list', items: [
            'Les « Réservez la date », les faire-part et votre site de mariage',
            'Les tenues du cortège, les cravates et les pochettes',
            'Les fleurs et la verdure',
            'Les nappes, les serviettes et les chemins de table',
            'Le gâteau et la table de desserts',
            'Les affiches, les menus et les cartons de table',
            'Les chandelles et l’éclairage',
          ] },
          { type: 'h3', text: 'Partagez les mêmes codes de couleur' },
          { type: 'p', text: 'Chaque couleur du générateur a un code de six caractères, comme #C99A93. Envoyez les codes à votre fleuriste, à votre papetier et à votre planificatrice avec une image de votre palette, pour que tout le monde travaille avec les mêmes couleurs.' },
          { type: 'h3', text: 'Regardez de vrais échantillons' },
          { type: 'p', text: 'Les écrans affichent les couleurs différemment. Avant de commander les robes ou les nappes, obtenez des échantillons de tissu et regardez-les ensemble, à la lumière du jour et sous une lumière chaude.' },
          { type: 'h3', text: 'Coordonnez sans tout assortir' },
          { type: 'p', text: 'Tout n’a pas à être exactement de la même teinte. Quelques nuances d’une même couleur, comme le rose poudré, le vieux rose et le mauve, ont plus de richesse qu’un assortiment parfait, et sont bien plus faciles à trouver.' },
          { type: 'h3', text: 'Prévenez vos invités' },
          { type: 'p', text: 'Si vous aimeriez que vos invités portent vos couleurs, ou qu’ils les évitent, dites-le à côté du code vestimentaire sur votre site de mariage. Voici [comment créer un site de mariage](/fr/blog/creer-un-site-web-de-mariage) en une vingtaine de minutes.' },
        ],
      },
      {
        heading: 'Des palettes de mariage populaires selon la saison',
        blocks: [
          { type: 'list', items: [
            '**Printemps :** rose poudré et sauge, lilas et jaune beurre, bleu poudré et pêche.',
            '**Été :** corail et bleu océan, bleuet et bouton-d’or, cobalt et citron.',
            '**Automne :** orange brûlé et bordeaux, terracotta et rose cendré, vert forêt et rouille.',
            '**Hiver :** bordeaux et or, marine et argent, émeraude et champagne.',
          ] },
          { type: 'p', text: 'Envie de voir l’une d’elles ? Choisissez le style correspondant dans le [générateur](#palette-tool) et prenez cette couleur comme couleur principale.' },
        ],
      },
      {
        heading: 'Votre liste pour la palette de couleurs',
        blocks: [
          { type: 'checklist', items: [
            'Regardez des photos de votre salle à la saison de votre mariage',
            'Choisissez un style et une couleur principale que vous aimez',
            'Ajoutez une deuxième couleur, un accent et un neutre',
            'Regardez des échantillons de tissu à la lumière du jour et sous une lumière chaude',
            'Demandez à votre fleuriste quelles fleurs dans vos couleurs sont de saison',
            'Partagez votre palette avec votre partenaire, votre cortège et vos fournisseurs',
            'Utilisez vos couleurs sur vos « Réservez la date », vos faire-part et votre site de mariage',
          ] },
        ],
      },
      moreTools('/fr/blog/palette-de-couleurs-mariage'),
    ],
    faqs: [
      { q: 'Combien de couleurs pour un mariage ?', a: 'De trois à cinq : une ou deux couleurs principales, un accent et un neutre comme l’ivoire ou le blanc. La verdure et les métaux comme l’or ou l’argent ne comptent généralement pas comme des couleurs.' },
      { q: 'Comment choisir les couleurs de mon mariage ?', a: 'Commencez par ce que vous ne pouvez pas changer, votre salle et la saison. Choisissez ensuite un style et une couleur que vous aimez, et bâtissez autour avec une deuxième couleur, un accent et un neutre. Le générateur de cette page le fait pour vous.' },
      { q: 'Quelles sont les couleurs de mariage les plus intemporelles ?', a: 'L’ivoire, le blanc, le rose poudré, le champagne, la verdure et l’or sont populaires depuis des décennies, et le marine, le bordeaux et l’émeraude sont des couleurs profondes classiques. Elles vont avec la plupart des salles et des saisons, et ne dateront pas vos photos.' },
      { q: 'Quand choisir les couleurs du mariage ?', a: 'Après avoir réservé la salle et fixé la date, habituellement 9 à 12 mois avant le mariage. Choisissez-les avant de réserver votre fleuriste ou de commander les faire-part et les robes.' },
      { q: 'Quelles couleurs de mariage sont les plus économiques ?', a: 'Le blanc, l’ivoire et la verdure, plus les couleurs de saison à votre date. Les nappes de location blanches, ivoire et noires sont les plus courantes et généralement les moins chères, et les faire-part numériques affichent n’importe quelle couleur sans frais supplémentaires.' },
      { q: 'Les invités peuvent-ils porter nos couleurs de mariage ?', a: 'Certains couples adorent, d’autres préfèrent que les invités les évitent pour que le cortège ressorte. Dans les deux cas, prévenez vos invités avec votre code vestimentaire sur votre site de mariage.' },
    ],
    related: ['invitations', 'event-templates', 'custom-sections', 'guest-photo-qr-code', 'event-reminder-emails', 'custom-domain'],
    cta: { title: 'Donnez vie à vos couleurs', text: 'Choisissez un modèle pour votre faire-part et votre site de mariage, ajustez ses couleurs à votre palette et partagez-le avec vos invités. C’est gratuit pour commencer.' },
  },
  {
    slug: 'creer-un-site-web-de-mariage',
    en: 'how-to-create-a-wedding-website',
    seo: {
      title: 'Comment créer un site web de mariage : le guide étape par étape',
      description: 'Comment créer votre site de mariage en quatre étapes, avec captures d’écran : choisissez un modèle, ajoutez la date et le lieu, activez les réponses et partagez votre lien. Gratuit pour commencer sur MyGala.',
      keywords: ['comment créer un site de mariage', 'site web de mariage', 'site de mariage gratuit', 'site de mariage étape par étape', 'site de mariage avec réponses', 'faire-part numérique mariage'],
    },
    eyebrow: 'Guide étape par étape',
    title: 'Comment créer votre site web de mariage',
    lead: 'Vous pouvez créer votre site de mariage en une vingtaine de minutes. Ce guide parcourt les quatre étapes sur MyGala, avec une capture de chacune : choisissez un modèle, ajoutez la date et le lieu, activez les réponses et partagez votre lien.',
    summary: 'Les quatre étapes, avec captures d’écran : choisissez un modèle, ajoutez la date et le lieu, activez les réponses et partagez votre lien.',
    cardImage: '/images/guides/how-to-create-a-wedding-website/step-2-what-guests-see.webp',
    published: '2026-10-25',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Nous allons suivre un couple, Emma et Liam, pendant qu’ils créent leur page. Avant de commencer, gardez à portée de main vos noms, la date du mariage et l’adresse de la salle. La liste d’invités peut venir plus tard. (Les captures sont en anglais; MyGala existe aussi en français.)' },
        ],
      },
      {
        heading: 'Étape 1 : choisissez un modèle',
        blocks: [
          { type: 'p', text: 'Tout site de mariage part d’un modèle. MyGala offre 8 modèles de mariage, des pivoines ivoire à une forêt à la chandelle, et chacun vient avec un faire-part assorti. Tous les modèles ont les mêmes fonctions : choisissez uniquement selon le look. Vous pouvez changer de modèle en tout temps sans perdre vos informations.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-1-choose-a-template.webp', width: 1600, height: 1000, alt: 'La galerie de thèmes de MyGala filtrée sur Mariages, avec The Day, Love et Nature, chacun avec son faire-part et son site côte à côte et un bouton Choisir', caption: 'La galerie de thèmes : chaque modèle de mariage montre son faire-part et son site côte à côte.' },
          { type: 'p', text: 'Ajoutez ensuite vos noms et la date, et choisissez votre adresse web. MyGala vous en suggère quelques-unes à partir de vos noms, comme **mygala.ca/emma-et-liam**. Pendant que vous tapez, votre faire-part et votre site se mettent à jour dans l’aperçu.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-1-names-date-address.webp', width: 1600, height: 1000, alt: 'L’écran de départ de MyGala avec le nom de l’événement Emma & Liam, la date du 12 juin 2027, un choix d’adresses web et des aperçus en direct du faire-part et du site', caption: 'Vos noms, la date et votre adresse web, avec un aperçu en direct du faire-part et du site.' },
          { type: 'try', occasion: 'wedding', text: 'Choisissez votre modèle et voyez-y vos noms' },
        ],
      },
      {
        heading: 'Étape 2 : ajoutez la date, le lieu et l’itinéraire',
        blocks: [
          { type: 'p', text: 'Votre page s’ouvre dans l’éditeur. Cliquez sur n’importe quel texte, bouton ou photo pour le modifier. Une courte liste à gauche vous suggère quoi faire ensuite, en commençant par l’heure et le lieu.' },
          { type: 'p', text: 'Ajoutez les heures de début et de fin, puis le nom et l’adresse de la salle. Commencez à taper l’adresse et choisissez-la dans la liste : la ville et le pays s’affichent aussi sur votre bannière, et vos invités ont un lien **Itinéraire** vers la carte.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-2-date-and-location.webp', width: 1000, height: 1202, narrow: true, alt: 'La fenêtre de modification de la date et du lieu dans MyGala, avec la date du 12 juin 2027, de 16 h à 23 h, et la salle Casa Loma au 1 Austin Terrace, à Toronto', caption: 'L’éditeur de date et de lieu : l’heure, la salle et son adresse.' },
          { type: 'p', text: 'Voici ce que vos invités voient sur leur téléphone : vos noms et la date sur la bannière, puis les détails de la cérémonie avec la salle, l’adresse et l’itinéraire.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-2-what-guests-see.webp', width: 1600, height: 1150, alt: 'Deux téléphones affichant le site de mariage d’Emma et Liam : la bannière avec leurs noms, la date et le bouton de réponse, et la section date et lieu de Casa Loma avec un lien d’itinéraire', caption: 'Ce que voient vos invités : la bannière, puis la date, la salle et l’itinéraire.' },
          { type: 'note', text: 'Vous avez une cérémonie, un cocktail et un souper ? Ajoutez chaque moment à votre **programme de l’événement** pour que vos invités sachent où et quand être toute la journée.' },
          { type: 'try', occasion: 'wedding', text: 'Ajoutez votre salle et voyez-la sur votre page' },
        ],
      },
      {
        heading: 'Étape 3 : activez les réponses',
        blocks: [
          { type: 'p', text: 'Les réponses sont activées dès le départ. Vos invités remplissent un court formulaire sur votre site : leur nom et leur courriel, s’ils viennent, combien de personnes les accompagnent et une note pour vous, pratique pour les demandes de menu et les allergies.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-3-rsvp-form.webp', width: 1000, height: 1150, narrow: true, alt: 'Le formulaire de réponse sur un téléphone, avec des champs pour le nom complet, le courriel, le téléphone, la présence, le nombre d’invités et une note au couple, et un bouton d’envoi', caption: 'Le formulaire de réponse que vos invités remplissent sur votre site.' },
          { type: 'p', text: 'Chaque réponse arrive sur votre page des réponses, avec le nombre de présents, le nombre d’absents et le total de personnes. Vous pouvez aussi :' },
          { type: 'list', items: [
            '**Recevoir un courriel** chaque fois que quelqu’un répond ou modifie sa réponse.',
            '**N’accepter que les réponses des invités de votre liste,** pour qu’un lien transféré n’ajoute pas d’invités en trop.',
            '**Exporter toutes les réponses dans un tableur** pour envoyer le nombre final à votre traiteur.',
          ] },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-3-rsvp-replies.webp', width: 1600, height: 1000, alt: 'La page des réponses de MyGala avec 5 présents, 1 absent et 10 invités au total, et chaque réponse avec le nom, le statut, le nombre d’invités et la note', caption: 'Toutes les réponses au même endroit, avec le total de personnes et la note de chaque invité.' },
          { type: 'note', text: 'Fixez votre date limite de réponse environ 3 à 4 semaines avant le mariage, pour avoir le temps de donner le nombre final à votre traiteur et à votre salle. Le [calculateur de date limite](/fr/blog/calculateur-date-limite-reponse) calcule la date exacte pour vous.' },
          { type: 'try', occasion: 'wedding', text: 'Activez les réponses de votre mariage' },
        ],
      },
      {
        heading: 'Étape 4 : partagez votre lien',
        blocks: [
          { type: 'p', text: 'Quand votre page est prête, cliquez sur **Partager** en haut de l’éditeur. Copiez votre lien, ou envoyez-le directement par WhatsApp, Facebook, courriel ou texto. Vos invités n’ont qu’à ouvrir le lien : pas besoin d’appli ni de compte.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-4-share-your-link.webp', width: 1600, height: 1000, alt: 'Le menu Partager de MyGala ouvert sur la page d’Emma et Liam, avec un bouton pour copier le lien et des options pour WhatsApp, Facebook, X, LinkedIn, Telegram, le courriel et le texto', caption: 'Le menu Partager : copiez votre lien ou envoyez-le par WhatsApp, courriel ou texto.' },
          { type: 'p', text: 'Pour quelque chose de plus formel, créez un faire-part assorti à votre site. Modifiez le texte, les polices et les couleurs, puis envoyez-le par courriel, texto ou WhatsApp, ou imprimez-le. Un code QR sur le faire-part mène vos invités directement au formulaire de réponse.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-4-matching-invitation.webp', width: 1600, height: 1000, alt: 'Le concepteur de faire-part de MyGala avec les informations d’Emma et Liam, le texte modifiable et un aperçu du faire-part assorti avec un code QR', caption: 'Le concepteur de faire-part : un faire-part assorti à votre site, avec un code QR pour répondre.' },
          { type: 'try', occasion: 'wedding', text: 'Créez votre site de mariage et partagez-le aujourd’hui' },
        ],
      },
      {
        heading: 'Avant de le partager',
        blocks: [
          { type: 'checklist', items: [
            'Ouvrez votre page sur votre téléphone comme le ferait un invité',
            'Vérifiez la date, les heures et l’adresse de la salle',
            'Envoyez-vous une réponse test pour vous assurer qu’elle vous parvient',
            'Ajoutez votre mot de bienvenue et une photo de bannière que vous aimez',
            'Mettez le lien sur vos « Réservez la date » et vos faire-part',
          ] },
          { type: 'note', text: 'Vous ne savez pas quoi d’autre mettre sur votre page ? Voyez [quoi mettre sur un site de mariage](/fr/blog/quoi-mettre-sur-un-site-de-mariage), du programme à la liste de cadeaux en passant par les infos de voyage.' },
        ],
      },
    ],
    faqs: [
      { q: 'Peut-on créer un site de mariage gratuitement ?', a: 'Oui. Sur MyGala, vous pouvez créer et partager votre site de mariage gratuitement, avec tous les modèles, les réponses, la liste d’invités, le décompte, la date, le lieu et le programme. Les invitations par courriel, texto et WhatsApp sont aussi gratuites, tout comme la liste de cadeaux. MyGala Live Party, un seul paiement par site de mariage, ajoute des extras comme le diaporama photo, les rappels et votre propre nom de domaine.' },
      { q: 'Combien de temps faut-il pour créer un site de mariage ?', a: 'Une vingtaine de minutes pour l’essentiel : choisir un modèle, ajouter vos noms, la date et le lieu, et activer les réponses. Vous pouvez continuer d’ajouter des détails, des photos et le programme au fil de vos plans.' },
      { q: 'Puis-je changer de modèle plus tard ?', a: 'Oui. Vous pouvez passer à un autre modèle en tout temps, et vos noms, la date, le lieu, les réponses et les autres informations restent intacts.' },
      { q: 'Les invités ont-ils besoin d’une appli ou d’un compte pour répondre ?', a: 'Non. Vos invités ouvrent votre lien dans n’importe quel navigateur, sur leur téléphone ou leur ordinateur, et remplissent le formulaire. Rien à télécharger, aucun compte à créer.' },
      { q: 'Les invités peuvent-ils répondre pour toute leur famille ?', a: 'Oui. Le formulaire demande combien de personnes accompagnent chaque invité : une seule personne peut répondre pour tous, et votre page des réponses affiche le total.' },
    ],
    related: ['event-templates', 'invitations', 'event-reminder-emails', 'guest-photo-qr-code', 'custom-sections', 'custom-domain'],
    cta: { title: 'Créez votre site de mariage', text: 'Choisissez un modèle, ajoutez la date et le lieu, activez les réponses et partagez un seul lien avec tous vos invités. C’est gratuit pour commencer.' },
  },
  {
    slug: 'liste-de-preparatifs-mariage',
    en: 'wedding-planning-checklist',
    seo: {
      title: 'La liste complète des préparatifs de mariage',
      description: 'Une liste mois par mois pour préparer votre mariage, de la première discussion sur le budget, plus de 12 mois avant, jusqu’aux cartes de remerciement, avec des conseils pour garder le cap.',
      keywords: ['liste préparatifs mariage', 'checklist mariage', 'échéancier de mariage', 'comment organiser un mariage', 'liste de tâches mariage', 'préparatifs mariage mois par mois'],
    },
    eyebrow: 'Préparatifs de mariage',
    title: 'La liste complète des préparatifs de mariage',
    lead: 'La plupart des mariages se préparent sur 12 à 18 mois, et les couples qui profitent de cette période sont souvent ceux qui la découpent en petites étapes datées. Cette liste vous mène de la première discussion sur le budget jusqu’aux cartes de remerciement, regroupée selon le moment où chaque tâche devrait se faire.',
    summary: 'De la première discussion sur le budget aux cartes de remerciement : chaque préparatif de mariage, regroupé selon le moment où le faire.',
    cardImage: '/images/themes/the-day/arch.jpeg',
    published: '2026-10-15',
    readMinutes: 8,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Voyez cet échéancier comme un guide, pas comme un règlement. Si vous préparez votre mariage en six mois, commencez quand même en haut et passez vite sur les premières sections. Les salles et les fournisseurs populaires se réservent en premier : ils passent avant tout ce qui est décoratif.' },
        ],
      },
      {
        heading: 'Plus de 12 mois avant : poser les bases',
        blocks: [
          { type: 'p', text: 'Toutes les décisions suivantes dépendent de trois chiffres : votre budget, votre nombre d’invités et votre date. Réglez-les d’abord. Le [calculateur de budget de mariage](/fr/blog/calculateur-budget-mariage) gratuit répartit votre budget entre chaque poste, et le [calculateur d’invités](/fr/blog/combien-d-invites-viendront) estime combien de personnes invitées viendront.' },
          { type: 'checklist', items: [
            'Discutez ensemble de votre vision : taille, style, saison, formel ou décontracté',
            'Fixez un budget total et entendez-vous sur qui contribue quoi',
            'Faites une première liste d’invités pour avoir un nombre de travail',
            'Décidez si vous ferez appel à une planificatrice ou à une coordonnatrice du jour J',
            'Choisissez deux ou trois dates possibles',
            'Visitez des salles et réservez les lieux de la cérémonie et de la réception',
            'Démarrez un tableur ou un outil partagé pour le budget, les invités et les fournisseurs',
            'Demandez à vos proches de faire partie du cortège',
            'Renseignez-vous sur une assurance mariage',
          ] },
          { type: 'image', src: '/images/themes/the-day/arch.jpeg', alt: 'Une arche florale de cérémonie face à des rangées de chaises blanches sur une pelouse' },
          { type: 'p', text: 'Une fois le contrat de la salle signé, votre date est réelle. Tout le reste se réserve autour d’elle.' },
        ],
      },
      {
        heading: '9 à 12 mois avant : réserver les grands fournisseurs',
        blocks: [
          { type: 'p', text: 'Les fournisseurs qui ne peuvent faire qu’un mariage par jour remplissent leur calendrier en premier. Réservez-les maintenant.' },
          { type: 'checklist', items: [
            'Réservez votre photographe et votre vidéaste',
            'Réservez votre traiteur, si la salle n’en fournit pas',
            'Réservez votre groupe ou votre DJ',
            'Commencez à magasiner les tenues; une robe peut prendre de 6 à 9 mois à arriver',
            'Choisissez les couleurs de votre mariage avec notre [générateur de palettes](/fr/blog/palette-de-couleurs-mariage)',
            'Créez un [site de mariage](/fr/mariage) avec votre date, la salle, les infos de voyage et la FAQ',
            'Réservez des blocs de chambres d’hôtel pour les invités de l’extérieur',
            'Réservez une séance photo de fiançailles, si vous en voulez une',
            'Envoyez les « Réservez la date », surtout pour un mariage à destination ou pendant les Fêtes',
          ] },
          { type: 'note', text: 'Un [site de mariage](/fr/mariage) vous évite des dizaines de questions répétées plus tard. Mettez le lien sur vos « Réservez la date » pour que vos invités sachent où regarder.' },
        ],
      },
      {
        heading: '6 à 9 mois avant : définir le style',
        blocks: [
          { type: 'p', text: 'Les grands morceaux réservés, cette étape porte sur le style et l’expérience de vos invités.' },
          { type: 'checklist', items: [
            'Réservez votre célébrant et parlez du déroulement de la cérémonie',
            'Engagez un fleuriste et décidez des bouquets, des centres de table et des fleurs de la cérémonie',
            'Choisissez les tenues du cortège et communiquez les dates limites de commande',
            'Créez votre liste de cadeaux et ajoutez-la à votre [site](/fr/mariage)',
            'Réservez coiffure et maquillage et planifiez les essais',
            'Planifiez le souper de répétition et réservez l’endroit',
            'Commencez à planifier votre voyage de noces et vérifiez la validité des passeports',
            'Réservez les extras : photomaton, éclairage, jeux extérieurs, vidéaste si ce n’est pas fait',
          ] },
          { type: 'image', src: '/images/themes/love/photo-1.jpeg', alt: 'Une mariée tenant un bouquet de roses rose pâle et crème', caption: 'Les bouquets, les centres de table et les fleurs de la cérémonie se décident à cette étape.' },
        ],
      },
      {
        heading: '3 à 6 mois avant : régler les détails',
        blocks: [
          { type: 'p', text: 'C’est le moment où les petites pièces pratiques se mettent en place.' },
          { type: 'checklist', items: [
            'Commandez les faire-part et la papeterie : programmes, menus, cartons de table',
            'Finalisez la liste d’invités et rassemblez les adresses postales',
            'Choisissez et commandez les alliances, en prévoyant le temps d’ajustement ou de gravure',
            'Faites une dégustation et commandez le gâteau ou les desserts',
            'Réservez la location : tables, chaises, nappes, chapiteaux, vaisselle',
            'Organisez le transport des mariés, du cortège et des invités au besoin',
            'Vérifiez les exigences pour le mariage là où vous vous mariez, y compris les délais et les pièces d’identité',
            'Achetez chaussures et accessoires et planifiez le premier essayage de la robe',
            'Choisissez les lectures de la cérémonie et commencez vos vœux si vous les écrivez',
          ] },
          { type: 'image', src: '/images/themes/the-day/photo-1.jpeg', alt: 'Deux alliances au creux d’une main', caption: 'Commandez les alliances assez tôt pour l’ajustement ou la gravure.' },
        ],
      },
      {
        heading: '1 à 3 mois avant : les faire-part partent, les plans se précisent',
        blocks: [
          { type: 'p', text: 'Les faire-part partent habituellement 6 à 8 semaines avant, avec une date limite de réponse environ 3 à 4 semaines avant le mariage. Le [calculateur de date limite](/fr/blog/calculateur-date-limite-reponse) établit vos dates exactes.' },
          { type: 'checklist', items: [
            'Postez les faire-part et fixez votre date limite de réponse',
            'Ébauchez l’horaire de la journée avec votre planificatrice, la salle et le photographe',
            'Donnez à votre photographe la liste des photos de famille incontournables',
            'Envoyez à votre DJ ou à votre groupe les chansons à jouer et celles à éviter',
            'Achetez les cadeaux du cortège et des parents',
            'Faites le dernier essai coiffure et maquillage',
            'Faites les démarches pour votre mariage civil dans les délais prévus',
            'Préparez des sacs de bienvenue pour les invités de l’extérieur',
            'Relancez les invités qui n’ont pas répondu',
          ] },
          { type: 'image', src: '/images/themes/nature/rsvp.jpeg', alt: 'Des souliers de mariage, un nœud papillon, des alliances et une carte « Our Wedding » à côté de roses crème', caption: 'Les faire-part partent 6 à 8 semaines avant le jour J.' },
        ],
      },
      {
        heading: 'Les dernières semaines : tout confirmer',
        blocks: [
          { type: 'p', text: 'Le but maintenant : déléguer le plus possible pour être pleinement présent le jour J.' },
          { type: 'h3', text: '2 à 4 semaines avant' },
          { type: 'checklist', items: [
            'Donnez le nombre final à votre traiteur et à la salle',
            'Faites le plan de table et commandez les cartes d’escorte ou les cartons de table',
            'Confirmez les heures d’arrivée, les adresses et les contacts avec chaque fournisseur',
            'Faites le dernier essayage de la robe ou de l’habit',
            'Portez vos souliers de mariage pour les assouplir',
            'Préparez les enveloppes de pourboires et de paiements finaux, identifiées par fournisseur',
          ] },
          { type: 'h3', text: 'La semaine du mariage' },
          { type: 'checklist', items: [
            'Partagez l’horaire de la journée avec votre cortège et vos fournisseurs',
            'Désignez une personne-ressource pour les questions des fournisseurs le jour J',
            'Préparez une trousse d’urgence : épingles, détachant, analgésiques, chargeur de téléphone',
            'Faites les valises du voyage de noces',
            'Assistez à la répétition et au souper de répétition',
            'Dormez bien la veille du grand jour',
          ] },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_reception.jpg', alt: 'Une table de réception dressée avec des assiettes blanches, des menus et un centre de table de fleurs blanches et de verdure', caption: 'Le nombre final, le plan de table et les cartons se finalisent dans les dernières semaines.' },
        ],
      },
      {
        heading: 'Après le mariage',
        blocks: [
          { type: 'checklist', items: [
            'Retournez la location et les objets empruntés',
            'Envoyez les cartes de remerciement dans les trois mois environ',
            'Faites enregistrer votre déclaration de mariage signée, si le célébrant ne le fait pas',
            'Mettez à jour votre nom sur vos pièces d’identité et vos comptes, si vous en changez',
            'Laissez des avis aux fournisseurs que vous avez adorés',
            'Faites conserver votre robe et votre bouquet, si vous voulez les garder',
          ] },
        ],
      },
      {
        heading: 'Quelques conseils pour vous simplifier la vie',
        blocks: [
          { type: 'p', text: '**Gardez tout au même endroit.** Un seul document ou outil partagé pour les invités, le budget, les contrats et les échéances évite de fouiller dans vos courriels.' },
          { type: 'p', text: '**Ajoutez un coussin de 10 à 15 % à votre budget.** Les petites dépenses comme les timbres, les pourboires, les retouches et les locations de dernière minute s’additionnent vite.' },
          { type: 'p', text: '**Déléguez tôt.** Confiez des tâches précises à des amis ou à des proches de confiance, pour que la journée roule sans que vous ayez à la diriger.' },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_toast.png', alt: 'Un couple et leurs invités qui lèvent leurs coupes de champagne pour porter un toast' },
          { type: 'p', text: 'Surtout, gardez-vous un peu de temps à deux. La liste est là pour servir la journée, pas l’inverse.' },
        ],
      },
    ],
    related: ['event-templates', 'invitations', 'event-reminder-emails', 'guest-photo-qr-code', 'livestream', 'custom-domain'],
    cta: { title: 'Tous les détails pour vos invités au même endroit', text: 'Créez un site de mariage gratuit pour votre date, la salle, le programme et les réponses, et partagez un seul lien avec tous vos invités.' },
  },
  {
    slug: 'quoi-mettre-sur-un-site-de-mariage',
    en: 'how-to-make-a-wedding-website',
    seo: {
      title: 'Quoi mettre sur un site de mariage : la liste complète',
      description: 'Quoi mettre sur un site de mariage : l’essentiel que chaque invité cherche (date, lieu, programme, réponse), les extras qu’ils apprécieront et une liste à cocher.',
      keywords: ['quoi mettre sur un site de mariage', 'contenu d’un site de mariage', 'liste site de mariage', 'idées site de mariage', 'sections d’un site de mariage', 'modèles de site de mariage'],
    },
    eyebrow: 'Sites de mariage',
    title: 'Quoi mettre sur un site de mariage',
    lead: 'Un site de mariage, c’est le lien auquel vos invités reviennent du « Réservez la date » jusqu’au lendemain matin. Voici tout ce qu’il devrait contenir, pour que plus personne n’ait à vous texter pour demander l’adresse.',
    summary: 'L’essentiel que chaque invité cherche, les extras qu’ils apprécieront et une liste à cocher.',
    cardImage: '/images/themes/love/aisle.jpeg',
    published: '2026-08-20',
    readMinutes: 7,
    sections: [
      {
        heading: 'Pourquoi un site de mariage',
        blocks: [
          { type: 'p', text: 'Un faire-part imprimé a de la place pour la date, le lieu et une carte-réponse. Vos invités ont besoin de bien plus : où dormir, quoi porter, à quelle heure part la navette, si les enfants sont invités et où trouver la liste de cadeaux. Un [site de mariage](/fr/mariage) réunit tout ça au même endroit, et vous pouvez le mettre à jour en tout temps sans rien réimprimer.' },
          { type: 'p', text: 'Il vous fait aussi gagner du temps. Au lieu de répondre aux mêmes questions par texto, vous envoyez un lien. Au lieu de suivre les réponses entre courriels et appels, chaque réponse arrive dans une seule liste d’invités.' },
          { type: 'note', text: 'Vous n’avez pas encore le vôtre ? Notre [guide étape par étape pour créer un site de mariage](/fr/blog/creer-un-site-web-de-mariage) vous accompagne avec des captures, du choix du modèle au partage de votre lien.' },
          { type: 'image', src: '/images/themes/love/aisle.jpeg', alt: 'Une allée de cérémonie au bord de la mer bordée de chaises et de supports dorés fleuris, menant à une arche florale face à l’océan', caption: 'À destination ou près de chez vous, les invités ont besoin des mêmes détails au même endroit.' },
        ],
      },
      {
        heading: 'L’essentiel de tout site de mariage',
        blocks: [
          { type: 'p', text: 'Voici les sections que les invités cherchent en premier. Elles sont toutes incluses gratuitement sur chaque [site de mariage](/fr/mariage) MyGala.' },
          { type: 'list', items: [
            '**Vos noms, la date et un mot de bienvenue.** La bannière est la première chose que les invités voient : choisissez une photo que vous aimez et une ligne ou deux sur votre histoire.',
            '**Un décompte** jusqu’au grand jour, que vos invités (et vous) consulterez plus souvent que vous le pensez.',
            '**Les détails de la cérémonie et de la réception,** avec l’heure, la salle, l’adresse et une carte avec l’itinéraire.',
            '**Le programme.** Le déroulement de la journée, ou de toute la fin de semaine, du cocktail de bienvenue au brunch d’au revoir.',
            '**Un formulaire de réponse** avec le nombre de personnes, pour qu’une seule personne réponde pour tout son groupe. Les réponses arrivent dans votre liste d’invités, exportable dans un tableur. Vous pouvez aussi importer votre liste depuis un tableur ou vos contacts.',
            '**Une galerie de photos** de votre séance de fiançailles ou de vos moments préférés à deux.',
            '**Votre langue.** Affichez la page en français, en anglais ou en espagnol, pour que chaque famille puisse la lire.',
          ] },
          { type: 'image', src: '/images/themes/nature/photo-1.jpeg', alt: 'Une cérémonie en forêt avec une arche drapée de tissu, des guirlandes lumineuses, des chandelles et des chaises en bois', caption: 'Ajoutez la salle avec une carte, pour qu’on trouve la cérémonie même en pleine forêt.' },
        ],
      },
      {
        heading: 'Les extras que vos invités apprécieront',
        blocks: [
          { type: 'p', text: 'Ces fonctions facilitent les semaines avant le mariage, et le jour J, pour tout le monde. Les trois premières sont gratuites sur toutes les pages; les autres viennent avec [MyGala Live Party](/live-party), un seul paiement par site de mariage, ou une à la fois, offertes seules.' },
          { type: 'list', items: [
            '**Voyage, hôtels, code vestimentaire et FAQ** dans des sections personnalisées, écrites à votre façon.',
            '**Une liste de cadeaux** qui renvoie vers n’importe quel magasin ou registre, avec votre propre mot sur les cadeaux.',
            '**Des faire-part** assortis à votre site, envoyés par courriel, texto ou WhatsApp, avec une réponse en un geste.',
            '**Des rappels par courriel** qui partent tout seuls un mois, une semaine ou un jour avant.',
            '**Des codes QR pour les photos des invités** sur les tables de la réception, pour qu’ils téléversent leurs photos sur votre page sans appli (gratuit jusqu’à 50 photos).',
            '**Une diffusion en direct** de la cérémonie pour la famille qui ne peut pas voyager, et des demandes de chansons pour le DJ.',
            '**Une page protégée par mot de passe,** si vous préférez que seuls vos invités la voient.',
          ] },
          { type: 'cta', title: 'Commencez votre site de mariage aujourd’hui', text: 'Tous les modèles, les réponses, le programme et le décompte sont gratuits. Ajoutez Live Party seulement si vous en avez besoin.', button: 'Créer mon site de mariage' },
        ],
      },
      {
        heading: 'Un design à l’image de votre mariage',
        blocks: [
          { type: 'p', text: 'Le design donne le ton avant même que vos invités lisent un mot. Choisissez-en un qui va avec votre salle et votre style, des fleurs ivoire classiques à une forêt à la chandelle ou une cérémonie sur la plage. Sur MyGala, chaque modèle de mariage inclut toutes les fonctions : vous choisissez seulement selon le look, et vous pouvez changer de modèle en tout temps sans perdre vos informations. Vos couleurs ne sont pas encore choisies ? Essayez notre [générateur de palettes de couleurs](/fr/blog/palette-de-couleurs-mariage).' },
          { type: 'templates', slugs: ['the-day', 'love', 'nature', 'quiet-coastal', 'midnight-botanical', 'vilma'] },
          { type: 'p', text: 'Ouvrez n’importe quel modèle ci-dessus pour voir en direct à quoi ressemblera votre page pour vos invités.' },
          { type: 'cta', title: 'Créez votre site de mariage', text: 'Choisissez un modèle, ajoutez vos noms et la date, et votre page est prête à partager. C’est gratuit pour commencer.', button: 'Créer mon site de mariage' },
        ],
      },
      {
        heading: 'Une adresse web facile à taper',
        blocks: [
          { type: 'p', text: 'Votre adresse web, c’est ce qui figure sur vos « Réservez la date » et vos faire-part : gardez-la courte et facile à taper. Chaque page MyGala a une adresse gratuite comme **mygala.ca/emma-et-liam**. Si vous voulez la vôtre, comme emmaetliam.com, vous pouvez brancher votre propre nom de domaine avec Live Party ou séparément.' },
        ],
      },
      {
        heading: 'Vérifiez, puis partagez le lien',
        blocks: [
          { type: 'p', text: 'Avant de partager, ouvrez votre page sur votre téléphone comme le ferait un invité. Vérifiez la date, les heures et les adresses, et envoyez-vous une réponse test pour vous assurer qu’elle vous parvient.' },
          { type: 'p', text: 'Puis partagez le lien partout : sur vos « Réservez la date » et vos faire-part, dans vos conversations de groupe et par courriel. Fixez votre date limite de réponse environ 3 à 4 semaines avant le mariage pour avoir le temps de donner le nombre final à votre traiteur.' },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_venue.jpg', alt: 'Une cérémonie au jardin avec des voilages roses sur une arche en bois et des chaises blanches sur la pelouse' },
        ],
      },
      {
        heading: 'Votre liste pour le site de mariage',
        blocks: [
          { type: 'checklist', items: [
            'Choisissez un modèle à l’image de votre mariage',
            'Choisissez une adresse web courte, ou branchez votre propre domaine',
            'Ajoutez vos noms, la date, la photo de bannière et le mot de bienvenue',
            'Ajoutez les détails de la cérémonie et de la réception avec la carte',
            'Ajoutez le programme de la journée ou de la fin de semaine',
            'Activez les réponses et importez votre liste d’invités',
            'Ajoutez le voyage, l’hôtel, le code vestimentaire et la liste de cadeaux',
            'Choisissez la langue de votre page',
            'Vérifiez-la sur votre téléphone et envoyez-vous une réponse test',
            'Partagez le lien sur vos « Réservez la date » et vos faire-part',
          ] },
          { type: 'note', text: 'Vous préparez aussi le reste du mariage ? Notre [liste complète des préparatifs de mariage](/fr/blog/liste-de-preparatifs-mariage) couvre chaque tâche, de 12 mois avant jusqu’aux cartes de remerciement.' },
        ],
      },
    ],
    faqs: [
      { q: 'Combien coûte un site de mariage ?', a: 'Un site de mariage MyGala est gratuit à créer et à partager, avec tous les modèles, les réponses, la liste d’invités, le décompte, les détails de l’événement et le programme. Les invitations par courriel, texto et WhatsApp sont aussi gratuites. MyGala Live Party est un seul paiement par site de mariage (pas un abonnement) qui ajoute des fonctions comme le diaporama photo, les rappels, la diffusion en direct, un nom de domaine personnalisé et de la place pour jusqu’à 500 photos d’invités (50 sur les pages gratuites). Chacune de ces fonctions est aussi offerte seule.' },
      { q: 'Que doit dire la première section d’un site de mariage ?', a: 'Vos noms, la date et la ville, avec une photo que vous aimez et une ligne ou deux de bienvenue. Les invités doivent voir d’un coup d’œil de qui c’est le mariage et quand, avec le bouton de réponse tout près.' },
      { q: 'Quand mettre notre site de mariage en ligne ?', a: 'Idéalement avant d’envoyer les « Réservez la date », environ 8 à 12 mois avant le mariage, pour y mettre le lien. Commencez par la date et le lieu, et ajoutez le reste au fil des réservations.' },
      { q: 'Peut-on garder notre site après le mariage ?', a: 'Oui. Votre page reste en ligne comme souvenir après le mariage.' },
    ],
    related: ['event-templates', 'invitations', 'guest-photo-qr-code', 'event-reminder-emails', 'custom-sections', 'custom-domain'],
    cta: { title: 'Créez votre site de mariage', text: 'Choisissez un modèle de mariage, ajoutez vos détails et partagez un seul lien avec tous vos invités. C’est gratuit pour commencer.' },
  },
];
