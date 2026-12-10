import Link from 'next/link';

// The free planning tools (budget, RSVP deadline, guest count, colour
// palette) in English, Spanish and French, for the blog in each language
// (app/lib/marketing/blog-i18n.ts). The labels of the tools' own data
// (categories, groups, styles, colours) stay in English in that data and
// are looked up here by the same ids. Shared by client and server.

export type ToolLang = 'en' | 'es' | 'fr';

// ── Shared ───────────────────────────────────────────────────────────────
export const COMMON = {
  en: { copyLink: 'Copy link', copyLinkShare: 'Copy link to share', linkCopied: 'Link copied!', copied: 'Copied!', save: 'Save to my MyGala', opening: 'Opening…', saveTitle: (what: string) => `Keep this ${what} in your free MyGala account`, optional: 'Optional', currency: 'Currency', locale: 'en-CA' },
  es: { copyLink: 'Copiar enlace', copyLinkShare: 'Copiar enlace para compartir', linkCopied: '¡Enlace copiado!', copied: '¡Copiado!', save: 'Guardar en mi MyGala', opening: 'Abriendo…', saveTitle: (what: string) => `Guarda este ${what} en tu cuenta gratis de MyGala`, optional: 'Opcional', currency: 'Moneda', locale: 'es-MX' },
  fr: { copyLink: 'Copier le lien', copyLinkShare: 'Copier le lien à partager', linkCopied: 'Lien copié !', copied: 'Copié !', save: 'Enregistrer dans mon MyGala', opening: 'Ouverture…', saveTitle: (what: string) => `Gardez ce ${what} dans votre compte MyGala gratuit`, optional: 'Facultatif', currency: 'Devise', locale: 'fr-CA' },
} as const;

export const CURRENCY_NAMES_I18N: Record<'es' | 'fr', Record<string, string>> = {
  es: { CAD: 'Dólar canadiense', USD: 'Dólar estadounidense', EUR: 'Euro', GBP: 'Libra esterlina', AUD: 'Dólar australiano', MXN: 'Peso mexicano' },
  fr: { CAD: 'Dollar canadien', USD: 'Dollar américain', EUR: 'Euro', GBP: 'Livre sterling', AUD: 'Dollar australien', MXN: 'Peso mexicain' },
};

// ── Budget calculator ────────────────────────────────────────────────────
export const BUDGET_WORDS = {
  en: {
    step1: 'Your budget and guests', total: 'Total budget', guests: 'Number of guests',
    step2: 'What matters most?', help: (n: number) => `Pick up to ${n} must-haves and they get a bigger share. Skipping something? Its share goes to everything else.`,
    mustHaves: 'Must-haves', skipping: 'Skipping',
    step3: 'Your budget, split', perGuest: 'per guest, all in', perGuestFood: 'per guest for food and drink', surprises: 'set aside for surprises',
    category: 'Category', share: 'Share', amount: 'Amount', mustHave: 'Must-have', skipped: 'Skipped', total2: 'Total',
    tip: (amount: string) => <>Each guest adds about <strong>{amount}</strong> to your wedding, so the guest list is the biggest lever you have. See how many people will come with the <Link href="/guest-count-planner">guest count planner</Link>.</>,
    reset: 'Back to typical shares', what: 'budget',
  },
  es: {
    step1: 'Tu presupuesto y tus invitados', total: 'Presupuesto total', guests: 'Número de invitados',
    step2: '¿Qué es lo más importante?', help: (n: number) => `Elige hasta ${n} prioridades y recibirán una parte mayor. ¿Vas a prescindir de algo? Su parte se reparte entre todo lo demás.`,
    mustHaves: 'Prioridades', skipping: 'Sin esto',
    step3: 'Tu presupuesto, repartido', perGuest: 'por invitado, en total', perGuestFood: 'por invitado en comida y bebida', surprises: 'reservado para imprevistos',
    category: 'Categoría', share: 'Porcentaje', amount: 'Monto', mustHave: 'Prioridad', skipped: 'Sin esto', total2: 'Total',
    tip: (amount: string) => <>Cada invitado suma unos <strong>{amount}</strong> a tu boda, así que la lista de invitados es lo que más mueve tu presupuesto. Calcula cuántos vendrán con la <Link href="/es/blog/cuantos-invitados-vendran">calculadora de invitados</Link>.</>,
    reset: 'Volver a los porcentajes típicos', what: 'presupuesto',
  },
  fr: {
    step1: 'Votre budget et vos invités', total: 'Budget total', guests: 'Nombre d’invités',
    step2: 'Qu’est-ce qui compte le plus ?', help: (n: number) => `Choisissez jusqu’à ${n} priorités : elles reçoivent une plus grande part. Vous laissez tomber un poste ? Sa part va à tout le reste.`,
    mustHaves: 'Priorités', skipping: 'On s’en passe',
    step3: 'Votre budget, réparti', perGuest: 'par invité, tout compris', perGuestFood: 'par invité pour le repas et les boissons', surprises: 'mis de côté pour les imprévus',
    category: 'Poste', share: 'Part', amount: 'Montant', mustHave: 'Priorité', skipped: 'Retiré', total2: 'Total',
    tip: (amount: string) => <>Chaque invité ajoute environ <strong>{amount}</strong> à votre mariage : la liste d’invités est donc votre plus grand levier. Voyez combien viendront avec le <Link href="/fr/blog/combien-d-invites-viendront">calculateur d’invités</Link>.</>,
    reset: 'Revenir aux parts habituelles', what: 'budget',
  },
};

export const BUDGET_CATEGORY_WORDS: Record<'es' | 'fr', Record<string, { label: string; covers: string }>> = {
  es: {
    food: { label: 'Comida y bebida', covers: 'Banquete, barra, meseros y propinas' },
    venue: { label: 'Lugar y renta de mobiliario', covers: 'Lugar de la ceremonia y la recepción, mesas, sillas, mantelería y carpa' },
    photo: { label: 'Fotografía y video', covers: 'Fotógrafo, videógrafo y álbumes' },
    attire: { label: 'Vestuario y belleza', covers: 'Vestido, traje, arreglos, zapatos, peinado y maquillaje' },
    flowers: { label: 'Flores y decoración', covers: 'Ramos, centros de mesa, flores de la ceremonia, velas e iluminación' },
    music: { label: 'Música y entretenimiento', covers: 'DJ o grupo, músicos de la ceremonia y sonido' },
    planner: { label: 'Wedding planner o coordinadora', covers: 'Organizadora completa o coordinadora del día' },
    rings: { label: 'Argollas', covers: 'Las dos argollas de matrimonio' },
    cake: { label: 'Pastel y postres', covers: 'Pastel de bodas, mesa de postres y bocadillos de madrugada' },
    paper: { label: 'Invitaciones y papelería', covers: 'Reserva la fecha, invitaciones, envíos, letreros y menús' },
    transport: { label: 'Transporte', covers: 'Auto para los novios y transporte para invitados' },
    favours: { label: 'Recuerdos y regalos', covers: 'Recuerdos para invitados y regalos para el cortejo y los papás' },
    ceremony: { label: 'Oficiante y trámites', covers: 'Honorarios del oficiante, licencia de matrimonio y cuotas de la ceremonia' },
    buffer: { label: 'Reserva para imprevistos', covers: 'Impuestos olvidados, extras de último minuto y horas extra' },
  },
  fr: {
    food: { label: 'Repas et boissons', covers: 'Traiteur, bar, service et pourboires' },
    venue: { label: 'Salle et location', covers: 'Lieu de la cérémonie et de la réception, tables, chaises, nappes et chapiteau' },
    photo: { label: 'Photo et vidéo', covers: 'Photographe, vidéaste et albums' },
    attire: { label: 'Tenues et beauté', covers: 'Robe, habit, retouches, chaussures, coiffure et maquillage' },
    flowers: { label: 'Fleurs et décor', covers: 'Bouquets, centres de table, fleurs de la cérémonie, bougies et éclairage' },
    music: { label: 'Musique et animation', covers: 'DJ ou groupe, musiciens de la cérémonie et sonorisation' },
    planner: { label: 'Planificatrice ou coordonnatrice', covers: 'Planificatrice complète ou coordonnatrice du jour J' },
    rings: { label: 'Alliances', covers: 'Les deux alliances' },
    cake: { label: 'Gâteau et desserts', covers: 'Gâteau de mariage, table de desserts et collation de fin de soirée' },
    paper: { label: 'Faire-part et papeterie', covers: 'Cartes « Réservez la date », invitations, envoi, affiches et menus' },
    transport: { label: 'Transport', covers: 'Voiture des mariés et navette pour les invités' },
    favours: { label: 'Cadeaux et souvenirs', covers: 'Souvenirs pour les invités et cadeaux pour le cortège et les parents' },
    ceremony: { label: 'Célébrant et formalités', covers: 'Honoraires du célébrant, publication des bans et frais de cérémonie' },
    buffer: { label: 'Coussin pour les imprévus', covers: 'Taxes oubliées, extras de dernière minute et heures supplémentaires' },
  },
};

// ── RSVP deadline calculator ─────────────────────────────────────────────
export const RSVP_WORDS = {
  en: {
    step1: 'Your event', typeLegend: 'Type of event', date: 'Event date', finalDue: 'Final count due', daysBefore: 'days before',
    finalHint: 'Ask your caterer or venue. Most need it 7 to 14 days before.',
    seating: 'I’ll make a seating chart', seatingNote: '(adds a few days to place everyone)',
    step2: 'Your RSVP deadline', pickDate: 'Pick your event date to see your deadline.',
    beforeEvent: (n: number) => `${n} days before your event`, soon: ' · that’s soon, so send invitations right away',
    passed: ' · this date has passed, so ask guests to reply as soon as they can',
    wording: (day: string) => `Kindly reply by ${day}`, copyWording: 'Copy wording',
    calendar: 'Add these dates to my calendar', what: 'RSVP timeline',
    today: 'Today', tomorrow: 'Tomorrow', inDays: (n: number) => `In ${n} days`, inMonths: (n: number) => `In ${n} months`, past: 'Already passed',
  },
  es: {
    step1: 'Tu evento', typeLegend: 'Tipo de evento', date: 'Fecha del evento', finalDue: 'Número final', daysBefore: 'días antes',
    finalHint: 'Pregunta a tu banquetero o al lugar. La mayoría lo necesita entre 7 y 14 días antes.',
    seating: 'Haré un plano de mesas', seatingNote: '(suma unos días para acomodar a todos)',
    step2: 'Tu fecha límite de confirmación', pickDate: 'Elige la fecha de tu evento para ver tu fecha límite.',
    beforeEvent: (n: number) => `${n} días antes de tu evento`, soon: ' · es pronto, así que envía las invitaciones ya',
    passed: ' · esta fecha ya pasó, así que pide a tus invitados que respondan lo antes posible',
    wording: (day: string) => `Favor de confirmar antes del ${day}`, copyWording: 'Copiar texto',
    calendar: 'Agregar estas fechas a mi calendario', what: 'calendario de confirmaciones',
    today: 'Hoy', tomorrow: 'Mañana', inDays: (n: number) => `En ${n} días`, inMonths: (n: number) => `En ${n} meses`, past: 'Ya pasó',
  },
  fr: {
    step1: 'Votre événement', typeLegend: 'Type d’événement', date: 'Date de l’événement', finalDue: 'Nombre final dû', daysBefore: 'jours avant',
    finalHint: 'Demandez à votre traiteur ou à la salle. La plupart en ont besoin 7 à 14 jours avant.',
    seating: 'Je ferai un plan de table', seatingNote: '(ajoute quelques jours pour placer tout le monde)',
    step2: 'Votre date limite de réponse', pickDate: 'Choisissez la date de votre événement pour voir votre date limite.',
    beforeEvent: (n: number) => `${n} jours avant votre événement`, soon: ' · c’est bientôt : envoyez les invitations dès maintenant',
    passed: ' · cette date est passée : demandez à vos invités de répondre dès que possible',
    wording: (day: string) => `Prière de répondre avant le ${day}`, copyWording: 'Copier le texte',
    calendar: 'Ajouter ces dates à mon agenda', what: 'calendrier des réponses',
    today: 'Aujourd’hui', tomorrow: 'Demain', inDays: (n: number) => `Dans ${n} jours`, inMonths: (n: number) => `Dans ${n} mois`, past: 'Déjà passé',
  },
};

export const RSVP_TYPE_WORDS: Record<'es' | 'fr', Record<string, string>> = {
  es: { wedding: 'Boda', destination: 'Boda en destino', party: 'Fiesta o celebración', corporate: 'Gala o evento de empresa' },
  fr: { wedding: 'Mariage', destination: 'Mariage à destination', party: 'Fête ou célébration', corporate: 'Gala ou événement d’entreprise' },
};

// The timeline's steps, by id: title, text and link label (the link's
// address: TIMELINE_LINKS).
export const RSVP_STEP_WORDS: Record<'es' | 'fr', {
  save: { title: string; text: string; textDestination: string; link: string };
  invite: { title: string; text: (deadline: string) => string; link: string };
  reminder: { title: string; text: string; link: string };
  deadline: { title: string; text: string };
  chase: { title: string; text: string };
  seating: { title: string; text: string; link: string };
  final: { title: string; text: string };
  event: { wedding: string; other: string; text: string };
}> = {
  es: {
    save: { title: 'Envía los reserva la fecha', text: 'Para que tus invitados aparten el día. Puedes incluir el enlace de tu página, con los detalles por llegar.', textDestination: 'Tus invitados necesitan tiempo para reservar vuelos, hotel y días libres. Incluye el lugar y dónde hospedarse.', link: 'Haz tu reserva la fecha' },
    invite: { title: 'Envía las invitaciones', text: (d) => `Pide a tus invitados que confirmen antes del ${d}. Pon la fecha límite en la invitación y en tu página.`, link: 'Diseña tu invitación' },
    reminder: { title: 'Recuerda a quienes no han respondido', text: 'Un recordatorio amable una semana antes de la fecha límite trae la mayoría de las respuestas tardías.', link: 'Recordatorios automáticos por correo' },
    deadline: { title: 'Fecha límite de confirmación', text: 'El último día para que tus invitados respondan.' },
    chase: { title: 'Llama o escribe a quien no haya respondido', text: 'Cuenta con que entre el 10 y el 20 % no responderá a tiempo. Un mensaje personal es la forma más rápida de obtener una respuesta.' },
    seating: { title: 'Termina tu plano de mesas', text: 'Con todas las respuestas, acomoda a tus invitados en las mesas y revisa sus menús y alergias.', link: 'Que cada invitado encuentre su mesa' },
    final: { title: 'Da el número final al banquetero y al lugar', text: 'La mayoría cobra por ese número aunque vengan menos personas.' },
    event: { wedding: 'El día de tu boda', other: 'Tu evento', text: '¡Disfrútalo!' },
  },
  fr: {
    save: { title: 'Envoyez les « Réservez la date »', text: 'Pour que vos invités bloquent la date. Le lien de votre page peut y figurer, avec les détails à venir.', textDestination: 'Vos invités ont besoin de temps pour réserver vols, hôtel et congés. Indiquez le lieu et où se loger.', link: 'Créer votre « Réservez la date »' },
    invite: { title: 'Envoyez les invitations', text: (d) => `Demandez à vos invités de répondre avant le ${d}. Indiquez la date limite sur l’invitation et sur votre page.`, link: 'Créer votre invitation' },
    reminder: { title: 'Relancez ceux qui n’ont pas répondu', text: 'Un rappel amical une semaine avant la date limite ramène la plupart des réponses en retard.', link: 'Rappels automatiques par courriel' },
    deadline: { title: 'Date limite de réponse', text: 'Le dernier jour pour que vos invités répondent.' },
    chase: { title: 'Appelez ou textez ceux qui n’ont pas répondu', text: 'Comptez 10 à 20 % d’invités qui manqueront la date limite. Un message personnel est le moyen le plus rapide d’obtenir une réponse.' },
    seating: { title: 'Terminez votre plan de table', text: 'Toutes les réponses en main, placez vos invités et vérifiez les choix de menu et les allergies.', link: 'Que chaque invité trouve sa table' },
    final: { title: 'Donnez le nombre final au traiteur et à la salle', text: 'La plupart facturent ce nombre même si moins de personnes viennent.' },
    event: { wedding: 'Le jour de votre mariage', other: 'Votre événement', text: 'Profitez-en !' },
  },
};

export const RSVP_STEP_LINKS: Record<ToolLang, Record<'save' | 'invite' | 'reminder' | 'seating', string>> = {
  en: { save: '/features/invitations', invite: '/design-your-invitation', reminder: '/features/event-reminder-emails', seating: '/features/find-your-table' },
  es: { save: '/es/funciones', invite: '/design-your-invitation', reminder: '/es/funciones', seating: '/es/funciones#mesas' },
  fr: { save: '/features/invitations', invite: '/design-your-invitation', reminder: '/features/event-reminder-emails', seating: '/fr/blog/plan-de-table-code-qr' },
};

// ── Guest count planner ──────────────────────────────────────────────────
export const GUEST_WORDS = {
  en: {
    step1: 'Who you’re inviting', help: 'Enter how many people you’ll invite from each group. The percentages are typical; change them if you know your crowd.',
    invited: 'Invited', likely: 'Likely to come', travelLegend: 'How far are guests travelling?',
    step2: 'Your venue', capacity: 'Venue capacity', people: 'people', perTable: 'Seats per table', catering: 'Catering per guest',
    step3: 'How many will come', about: (n: number) => `About ${n} guests`,
    range: (low: number, high: number, invited: number, rate: number) => <>Likely between <strong>{low}</strong> and <strong>{high}</strong> of the {invited} people you invite ({rate}% on average).</>,
    fillLabel: (pct: number) => `A good turnout fills ${pct}% of the venue`,
    fits: (room: number, more: number) => <>Even with a good turnout you’ll fit, with <strong>{room}</strong> seats to spare. You could invite about <strong>{more}</strong> more people.</>,
    over: (over: number, fewer: number) => <>A good turnout would be <strong>{over}</strong> over capacity. Invite about <strong>{fewer}</strong> fewer people, or send a second round of invitations as replies come in.</>,
    tables: (t: number) => `tables of ${t} for a good turnout`, cateringFor: (low: number, high: number) => `catering, for ${low} to ${high} guests`,
    sayNo: 'people likely to say no', late: 'may miss the RSVP deadline, so plan to follow up',
    tip: <>Next: set an RSVP deadline that gives you time to chase late replies with the <Link href="/rsvp-deadline-calculator">RSVP deadline calculator</Link>, and see what your guest count means for the rest of your spending with the <Link href="/wedding-budget-calculator">wedding budget calculator</Link>.</>,
    reset: 'Start from zero', what: 'guest count plan',
  },
  es: {
    step1: 'A quién vas a invitar', help: 'Escribe cuántas personas invitarás de cada grupo. Los porcentajes son los típicos; cámbialos si conoces a tus invitados.',
    invited: 'Invitados', likely: 'Probablemente vienen', travelLegend: '¿Qué tan lejos viajan tus invitados?',
    step2: 'Tu lugar', capacity: 'Capacidad del lugar', people: 'personas', perTable: 'Personas por mesa', catering: 'Banquete por invitado',
    step3: 'Cuántos vendrán', about: (n: number) => `Unos ${n} invitados`,
    range: (low: number, high: number, invited: number, rate: number) => <>Probablemente entre <strong>{low}</strong> y <strong>{high}</strong> de las {invited} personas que invites ({rate} % en promedio).</>,
    fillLabel: (pct: number) => `Una buena asistencia ocupa el ${pct} % del lugar`,
    fits: (room: number, more: number) => <>Aun con una buena asistencia cabrán todos, con <strong>{room}</strong> lugares libres. Podrías invitar a unas <strong>{more}</strong> personas más.</>,
    over: (over: number, fewer: number) => <>Con una buena asistencia te pasarías por <strong>{over}</strong> personas. Invita a unas <strong>{fewer}</strong> personas menos, o envía una segunda ronda de invitaciones conforme lleguen las respuestas.</>,
    tables: (t: number) => `mesas de ${t} para una buena asistencia`, cateringFor: (low: number, high: number) => `de banquete, para ${low} a ${high} invitados`,
    sayNo: 'personas que probablemente dirán que no', late: 'podrían no responder a tiempo, así que planea darles seguimiento',
    tip: <>Después: elige una fecha límite que te dé tiempo de perseguir respuestas con la <Link href="/es/blog/calculadora-fecha-limite-confirmacion">calculadora de fecha límite</Link>, y mira qué significa tu número de invitados para el resto del gasto con la <Link href="/es/blog/calculadora-de-presupuesto-de-boda">calculadora de presupuesto</Link>.</>,
    reset: 'Empezar de cero', what: 'plan de invitados',
  },
  fr: {
    step1: 'Qui vous invitez', help: 'Indiquez combien de personnes vous invitez dans chaque groupe. Les pourcentages sont typiques ; modifiez-les si vous connaissez votre monde.',
    invited: 'Invités', likely: 'Viendront probablement', travelLegend: 'Vos invités viennent-ils de loin ?',
    step2: 'Votre salle', capacity: 'Capacité de la salle', people: 'personnes', perTable: 'Places par table', catering: 'Traiteur par invité',
    step3: 'Combien viendront', about: (n: number) => `Environ ${n} invités`,
    range: (low: number, high: number, invited: number, rate: number) => <>Probablement entre <strong>{low}</strong> et <strong>{high}</strong> des {invited} personnes invitées ({rate} % en moyenne).</>,
    fillLabel: (pct: number) => `Une bonne participation remplit ${pct} % de la salle`,
    fits: (room: number, more: number) => <>Même avec une bonne participation, tout le monde entre, avec <strong>{room}</strong> places de trop. Vous pourriez inviter environ <strong>{more}</strong> personnes de plus.</>,
    over: (over: number, fewer: number) => <>Une bonne participation dépasserait la capacité de <strong>{over}</strong> personnes. Invitez environ <strong>{fewer}</strong> personnes de moins, ou envoyez une deuxième vague d’invitations au fil des réponses.</>,
    tables: (t: number) => `tables de ${t} pour une bonne participation`, cateringFor: (low: number, high: number) => `de traiteur, pour ${low} à ${high} invités`,
    sayNo: 'personnes qui diront probablement non', late: 'pourraient manquer la date limite : prévoyez de les relancer',
    tip: <>Ensuite : choisissez une date limite qui vous laisse le temps de relancer avec le <Link href="/fr/blog/calculateur-date-limite-reponse">calculateur de date limite</Link>, et voyez ce que votre nombre d’invités change au reste du budget avec le <Link href="/fr/blog/calculateur-budget-mariage">calculateur de budget</Link>.</>,
    reset: 'Repartir de zéro', what: 'plan d’invités',
  },
};

export const GUEST_GROUP_WORDS: Record<'es' | 'fr', Record<string, { label: string; hint: string }>> = {
  es: {
    family: { label: 'Familia cercana', hint: 'Papás, hermanos, abuelos' },
    extended: { label: 'Familia extendida', hint: 'Tíos, tías, primos' },
    close: { label: 'Amigos cercanos', hint: 'Las personas que ves siempre' },
    friends: { label: 'Otros amigos', hint: 'Excompañeros, equipo, vecinos' },
    parents: { label: 'Amigos de los papás', hint: 'Amigos de la familia que invitan tus papás' },
    work: { label: 'Compañeros de trabajo', hint: 'Colegas y clientes' },
    plus: { label: 'Acompañantes', hint: 'Parejas y acompañantes de los invitados' },
    kids: { label: 'Niños', hint: 'Si hay niños invitados' },
  },
  fr: {
    family: { label: 'Famille proche', hint: 'Parents, frères et sœurs, grands-parents' },
    extended: { label: 'Famille élargie', hint: 'Oncles, tantes, cousins' },
    close: { label: 'Amis proches', hint: 'Les gens que vous voyez tout le temps' },
    friends: { label: 'Autres amis', hint: 'Anciens camarades, coéquipiers, voisins' },
    parents: { label: 'Amis des parents', hint: 'Amis de la famille invités par vos parents' },
    work: { label: 'Collègues', hint: 'Collègues et clients' },
    plus: { label: 'Accompagnateurs', hint: 'Conjoints et accompagnateurs des invités' },
    kids: { label: 'Enfants', hint: 'Si les enfants sont invités' },
  },
};

export const TRAVEL_WORDS: Record<'es' | 'fr', Record<string, string>> = {
  es: { local: 'La mayoría vive cerca', some: 'Más o menos la mitad viaja', most: 'La mayoría viaja (boda en destino)' },
  fr: { local: 'La plupart sont du coin', some: 'Environ la moitié voyagent', most: 'La plupart voyagent (à destination)' },
};

// ── Colour palette generator ─────────────────────────────────────────────
export const PALETTE_WORDS = {
  en: {
    invitationAria: 'Your palette on a wedding invitation', together: 'TOGETHER WITH THEIR FAMILIES', date: 'SATURDAY, JUNE 12, 2027', time: 'Four o’clock in the afternoon', rsvp: 'RSVP',
    partyAria: 'Your main and second colours on the wedding party',
    step1: 'Tell us about your wedding', optional: '(optional)', help1: 'Three quick questions, and we’ll suggest the styles that suit it.',
    when: 'When is it?', where: 'Where is it?', feel: 'How should it feel?', suggested: 'Suggested for you:',
    step2: 'Choose a style', step3: 'Pick your main colour',
    help3: (style: string) => `Start with a colour you love: a flower, the bridesmaid dresses, your venue. These suit ${style}:`,
    anyColour: 'Any colour',
    softer: (style: string) => `This shade is brighter than most ${style} palettes. It can work as a small accent, but as the main colour a softer version is easier to match.`,
    tryInstead: (c: string) => `Try ${c} instead`,
    step4: 'Your palette', thePalette: (style: string) => `The ${style} palette`,
    help4: 'Click a colour to change it, or lock the ones you love and try another mix.',
    change: 'Change', changeThe: (r: string) => `Change the ${r}`, lock: (r: string) => `Lock the ${r}`, unlock: (r: string) => `Unlock the ${r}`, locked: 'Locked', lockThis: 'Lock this colour',
    metal: 'Metal', metalUse: 'Cutlery, candle holders, frames',
    another: 'Try another mix', copyColours: 'Copy colours', copyLink: 'Copy link to this palette',
    shareAria: 'How much of each colour', shareTitle: 'How much of each', about: (n: number) => `about ${n}%`,
    shareNote: 'Mostly neutral, then your main colour, with the accent in small touches.',
    onInvitation: 'On your invitation', onParty: 'On your wedding party', tip: (style: string) => `${style} tip:`,
  },
  es: {
    invitationAria: 'Tu paleta en una invitación de boda', together: 'JUNTO CON SUS FAMILIAS', date: 'SÁBADO 12 DE JUNIO DE 2027', time: 'A las cuatro de la tarde', rsvp: 'CONFIRMA',
    partyAria: 'Tus colores principal y secundario en el cortejo',
    step1: 'Cuéntanos de tu boda', optional: '(opcional)', help1: 'Tres preguntas rápidas, y te sugerimos los estilos que le van.',
    when: '¿Cuándo es?', where: '¿Dónde es?', feel: '¿Cómo quieres que se sienta?', suggested: 'Sugeridos para ti:',
    step2: 'Elige un estilo', step3: 'Elige tu color principal',
    help3: (style: string) => `Empieza con un color que te encante: una flor, los vestidos de las damas, tu lugar. Estos van con ${style}:`,
    anyColour: 'Cualquier color',
    softer: (style: string) => `Este tono es más intenso que la mayoría de las paletas de estilo ${style}. Puede funcionar como un acento pequeño, pero como color principal es más fácil combinar una versión más suave.`,
    tryInstead: (c: string) => `Prueba ${c}`,
    step4: 'Tu paleta', thePalette: (style: string) => `La paleta ${style}`,
    help4: 'Haz clic en un color para cambiarlo, o fija los que te encantan y prueba otra mezcla.',
    change: 'Cambiar', changeThe: (r: string) => `Cambiar ${r}`, lock: (r: string) => `Fijar ${r}`, unlock: (r: string) => `Soltar ${r}`, locked: 'Fijado', lockThis: 'Fijar este color',
    metal: 'Metal', metalUse: 'Cubiertos, candelabros, marcos',
    another: 'Probar otra mezcla', copyColours: 'Copiar colores', copyLink: 'Copiar enlace a esta paleta',
    shareAria: 'Cuánto de cada color', shareTitle: 'Cuánto de cada uno', about: (n: number) => `alrededor del ${n} %`,
    shareNote: 'Sobre todo el neutro, luego tu color principal, y el acento en toques pequeños.',
    onInvitation: 'En tu invitación', onParty: 'En tu cortejo', tip: (style: string) => `Consejo para ${style}:`,
  },
  fr: {
    invitationAria: 'Votre palette sur un faire-part de mariage', together: 'AVEC LEURS FAMILLES', date: 'SAMEDI 12 JUIN 2027', time: 'À seize heures', rsvp: 'RÉPONDRE',
    partyAria: 'Vos couleurs principale et secondaire sur le cortège',
    step1: 'Parlez-nous de votre mariage', optional: '(facultatif)', help1: 'Trois petites questions, et nous vous suggérons les styles qui s’y prêtent.',
    when: 'Quand est-ce ?', where: 'Où est-ce ?', feel: 'Quelle ambiance ?', suggested: 'Suggérés pour vous :',
    step2: 'Choisissez un style', step3: 'Choisissez votre couleur principale',
    help3: (style: string) => `Partez d’une couleur que vous aimez : une fleur, les robes des demoiselles d’honneur, votre salle. Celles-ci vont avec le style ${style} :`,
    anyColour: 'Toute couleur',
    softer: (style: string) => `Cette teinte est plus vive que la plupart des palettes ${style}. Elle peut servir de petit accent, mais comme couleur principale, une version plus douce s’agence plus facilement.`,
    tryInstead: (c: string) => `Essayez plutôt ${c}`,
    step4: 'Votre palette', thePalette: (style: string) => `La palette ${style}`,
    help4: 'Cliquez sur une couleur pour la changer, ou verrouillez celles que vous aimez et essayez un autre mélange.',
    change: 'Changer', changeThe: (r: string) => `Changer : ${r}`, lock: (r: string) => `Verrouiller : ${r}`, unlock: (r: string) => `Déverrouiller : ${r}`, locked: 'Verrouillée', lockThis: 'Verrouiller cette couleur',
    metal: 'Métal', metalUse: 'Ustensiles, bougeoirs, cadres',
    another: 'Essayer un autre mélange', copyColours: 'Copier les couleurs', copyLink: 'Copier le lien de cette palette',
    shareAria: 'Quelle part de chaque couleur', shareTitle: 'Quelle part de chacune', about: (n: number) => `environ ${n} %`,
    shareNote: 'Surtout le neutre, puis votre couleur principale, et l’accent par petites touches.',
    onInvitation: 'Sur votre faire-part', onParty: 'Sur votre cortège', tip: (style: string) => `Conseil ${style} :`,
  },
};

export const PALETTE_CHOICE_WORDS: Record<'es' | 'fr', Record<string, string>> = {
  es: {
    spring: 'Primavera', summer: 'Verano', fall: 'Otoño', winter: 'Invierno',
    garden: 'Jardín o parque', beach: 'Playa o lago', barn: 'Granero o rancho', ballroom: 'Salón o hotel', city: 'Loft o restaurante', forest: 'Bosque o montaña', vineyard: 'Viñedo o hacienda',
    romantic: 'Romántica', relaxed: 'Relajada y natural', elegant: 'Elegante y formal', fun: 'Alegre y divertida', moody: 'Intensa y dramática', modern: 'Sencilla y moderna',
    tonal: 'Tonal: tonos de un mismo color', analogous: 'Vecinos: colores juntos en la rueda', complementary: 'Contraste: un color opuesto como acento', split: 'Contraste suave: dos colores cerca del opuesto', triad: 'Mezcla de jardín: tres colores bien repartidos',
    main: 'Color principal', second: 'Segundo color', accent: 'Acento', neutral: 'Neutro',
    useMain: 'Cortejo, flores, invitaciones', useSecond: 'Flores, corbatas, detalles de mesa', useAccent: 'Toques pequeños: listones, pastel, letreros', useNeutral: 'Mantelería, papelería, fondos',
    Greenery: 'Follaje', 'Earth tone': 'Tono tierra', 'Deep tone': 'Tono profundo', 'Soft tone': 'Tono suave',
    useGreenery: 'Follaje, guirnaldas, caminos de mesa', 'useEarth tone': 'Madera, texturas, servilletas', 'useDeep tone': 'Terciopelo, velas, algunas flores', 'useSoft tone': 'Listones, servilletas, detalles de papel',
  },
  fr: {
    spring: 'Printemps', summer: 'Été', fall: 'Automne', winter: 'Hiver',
    garden: 'Jardin ou parc', beach: 'Plage ou lac', barn: 'Grange ou ferme', ballroom: 'Salle de bal ou hôtel', city: 'Loft ou restaurant', forest: 'Forêt ou montagne', vineyard: 'Vignoble ou domaine',
    romantic: 'Romantique', relaxed: 'Décontractée et naturelle', elegant: 'Élégante et formelle', fun: 'Vive et festive', moody: 'Intense et dramatique', modern: 'Simple et moderne',
    tonal: 'Camaïeu : des nuances d’une couleur', analogous: 'Voisines : des couleurs côte à côte sur le cercle', complementary: 'Contraste : une couleur opposée en accent', split: 'Contraste doux : deux couleurs près de l’opposée', triad: 'Mélange champêtre : trois couleurs bien réparties',
    main: 'Couleur principale', second: 'Deuxième couleur', accent: 'Accent', neutral: 'Neutre',
    useMain: 'Cortège, fleurs, faire-part', useSecond: 'Fleurs, cravates, détails de table', useAccent: 'Petites touches : rubans, gâteau, affiches', useNeutral: 'Nappes, papeterie, décors',
    Greenery: 'Verdure', 'Earth tone': 'Ton terre', 'Deep tone': 'Ton profond', 'Soft tone': 'Ton doux',
    useGreenery: 'Feuillage, guirlandes, chemins de table', 'useEarth tone': 'Bois, textures, serviettes', 'useDeep tone': 'Velours, bougies, quelques fleurs', 'useSoft tone': 'Rubans, serviettes, détails en papier',
  },
};

export const PALETTE_STYLE_WORDS: Record<'es' | 'fr', Record<string, { name: string; blurb: string; tip: string }>> = {
  es: {
    'romantic-garden': { name: 'Jardín romántico', blurb: 'Rosa empolvado, durazno y salvia, como un jardín en junio.', tip: 'Las rosas de jardín, las peonías y los ranúnculos vienen en casi todos los tonos de esta paleta, así que tu florista tiene mucho con qué trabajar.' },
    wildflower: { name: 'Pradera de flores silvestres', blurb: 'Aciano, botón de oro y amapola, en ramos sueltos.', tip: 'Deja que las flores pongan el color. Con ramos tan coloridos, mantén la mantelería y la papelería en tu neutro.' },
    classic: { name: 'Clásico y atemporal', blurb: 'Marfil, rubor y champaña con follaje suave.', tip: 'Las paletas clásicas se ven bien en fotos durante décadas. Agrega un color más profundo, como azul marino o vino, si quieres más contraste.' },
    farmhouse: { name: 'Rancho rústico', blurb: 'Azul empolvado, yute y eucalipto sobre madera vieja.', tip: 'Las mesas de madera, las luces y el follaje ya son parte de la mayoría de los ranchos, así que tus colores solo necesitan unos toques: servilletas, listones, flores.' },
    boho: { name: 'Boho desierto', blurb: 'Terracota, rosa empolvado y tonos de pampas.', tip: 'Las flores secas y el pasto de pampas van con esta paleta, duran meses y pueden costar menos que las flores frescas fuera de temporada.' },
    coastal: { name: 'Playa y costa', blurb: 'Azul mar, verde espuma y un poco de coral, con arena.', tip: 'El sol fuerte deslava los colores pálidos en las fotos. Junto al agua, un azul o coral medio se ve mejor que solo pasteles.' },
    modern: { name: 'Moderno minimalista', blurb: 'Negro, blanco y gris cálido, con un color.', tip: 'Elige un color y úsalo con confianza. Una paleta minimalista funciona porque todo lo demás se queda en calma.' },
    vintage: { name: 'Vintage', blurb: 'Malva empolvado, verde azulado desvaído y encaje antiguo.', tip: 'La vajilla de segunda mano, el encaje y los marcos antiguos le dan vida a esta paleta, y las piezas dispares son parte del encanto.' },
    glam: { name: 'Glamour art déco', blurb: 'Esmeralda, negro y champaña, con dorado.', tip: 'Las paletas glamorosas necesitan mucha luz. Las velas, los espejos y los metálicos evitan que los colores profundos se sientan pesados de noche.' },
    tropical: { name: 'Tropical', blurb: 'Fucsia, mandarina y sol, con hojas de palma.', tip: 'Las paletas vivas son más fáciles de equilibrar con mucho verde y blanco. Las hojas tropicales grandes cuestan poco y llenan mucho espacio.' },
    moody: { name: 'Romance intenso', blurb: 'Vino, ciruela y verde profundo, a la luz de las velas.', tip: 'Los colores oscuros se ven negros con poca luz. Agrega un rubor suave o champaña para que los detalles se vean en las fotos.' },
    woodland: { name: 'Bosque encantado', blurb: 'Verde bosque, musgo y óxido, entre los árboles.', tip: 'En el bosque, el follaje es tu decoración gratis. Mejor gasta en unos acentos cálidos y mucha luz de velas.' },
    harvest: { name: 'Cosecha de otoño', blurb: 'Naranja quemado, vino y mostaza.', tip: 'Las flores y hojas de otoño, como dalias, crisantemos y hojas que cambian de color, están en temporada y suelen costar menos que las flores importadas.' },
    winter: { name: 'Invierno de cuento', blurb: 'Azul hielo, plata y verde pino.', tip: 'Las ramas de pino, las piñas y las flores blancas son fáciles de conseguir en invierno. Agrega listón de terciopelo en tu color principal para dar calidez.' },
    vineyard: { name: 'Viñedo toscano', blurb: 'Vino, terracota, oliva y lavanda.', tip: 'Las ramas de olivo, los limones y la lavanda hacen centros de mesa bonitos y duraderos que van con esta paleta.' },
    pastel: { name: 'Pasteles de primavera', blurb: 'Lila, amarillo mantequilla, menta y azul bebé.', tip: 'Los pasteles juntos pueden verse deslavados. Dales un tono un poco más profundo, o un blanco nítido, para que cada uno resalte.' },
    mountain: { name: 'Lago de montaña', blurb: 'Azul pizarra, pino y un óxido cálido.', tip: 'Deja que la vista mande. Los colores del paisaje a tu alrededor siempre se verán bien en tus fotos.' },
    industrial: { name: 'Loft urbano', blurb: 'Pizarra, coñac y eucalipto, con cobre.', tip: 'El ladrillo, el concreto y el acero ya son parte del estilo. Los colores cálidos y la luz de las velas evitan que un loft se sienta frío.' },
    jewel: { name: 'Tonos joya', blurb: 'Zafiro, esmeralda, amatista y rubí.', tip: 'Los tonos joya son intensos, así que necesitan un neutro tranquilo. La mantelería marfil deja que cada color brille sin competir.' },
    mediterranean: { name: 'Mediterráneo', blurb: 'Cobalto, limón y terracota sobre blanco.', tip: 'Los limones, las ramas de olivo y la cerámica azul y blanca hacen centros de mesa fáciles y económicos para esta paleta.' },
  },
  fr: {
    'romantic-garden': { name: 'Jardin romantique', blurb: 'Vieux rose, pêche et sauge, comme un jardin en juin.', tip: 'Roses de jardin, pivoines et renoncules existent dans presque toutes les teintes de cette palette : votre fleuriste aura de quoi faire.' },
    wildflower: { name: 'Prairie fleurie', blurb: 'Bleuet, bouton-d’or et coquelicot, en bouquets libres.', tip: 'Laissez les fleurs porter la couleur. Avec des bouquets aussi colorés, gardez les nappes et la papeterie dans votre neutre.' },
    classic: { name: 'Classique et intemporel', blurb: 'Ivoire, rose poudré et champagne avec une verdure douce.', tip: 'Les palettes classiques restent belles en photo pendant des décennies. Ajoutez une couleur plus profonde, comme le marine ou le bordeaux, pour plus de contraste.' },
    farmhouse: { name: 'Ferme rustique', blurb: 'Bleu poudré, jute et eucalyptus sur du vieux bois.', tip: 'Tables en bois, guirlandes lumineuses et verdure font déjà partie de la plupart des granges : vos couleurs n’ont besoin que de quelques touches.' },
    boho: { name: 'Bohème désert', blurb: 'Terracotta, rose poudré et tons de pampa.', tip: 'Les fleurs séchées et l’herbe de la pampa vont avec cette palette, se gardent des mois et peuvent coûter moins cher que les fleurs fraîches hors saison.' },
    coastal: { name: 'Bord de mer', blurb: 'Bleu océan, vert d’eau et un peu de corail, avec le sable.', tip: 'Le grand soleil délave les couleurs pâles en photo. Près de l’eau, un bleu ou un corail moyen tient mieux que les seuls pastels.' },
    modern: { name: 'Moderne minimaliste', blurb: 'Noir, blanc et gris chaud, avec une couleur.', tip: 'Choisissez une couleur et assumez-la. Une palette minimaliste fonctionne parce que tout le reste reste sobre.' },
    vintage: { name: 'Vintage', blurb: 'Mauve poudré, sarcelle passé et dentelle ancienne.', tip: 'Vaisselle chinée, dentelle et cadres anciens donnent vie à cette palette, et les pièces dépareillées font partie du charme.' },
    glam: { name: 'Glamour Art déco', blurb: 'Émeraude, noir et champagne, avec de l’or.', tip: 'Les palettes glamour demandent beaucoup de lumière. Bougies, miroirs et métallisés empêchent les couleurs profondes de paraître lourdes le soir.' },
    tropical: { name: 'Tropical', blurb: 'Fuchsia, mandarine et soleil, avec des feuilles de palmier.', tip: 'Les palettes vives s’équilibrent mieux avec beaucoup de vert et de blanc. Les grandes feuilles tropicales coûtent peu et remplissent beaucoup d’espace.' },
    moody: { name: 'Romance sombre', blurb: 'Bordeaux, prune et vert profond, à la chandelle.', tip: 'Les couleurs sombres paraissent noires dans la pénombre. Ajoutez un rose poudré ou du champagne pour que les détails ressortent en photo.' },
    woodland: { name: 'Forêt enchantée', blurb: 'Vert forêt, mousse et rouille, sous les arbres.', tip: 'En forêt, la verdure est votre décor gratuit. Misez plutôt sur quelques accents chauds et beaucoup de chandelles.' },
    harvest: { name: 'Récolte d’automne', blurb: 'Orange brûlé, bordeaux et moutarde.', tip: 'Les fleurs et le feuillage d’automne, comme les dahlias, les chrysanthèmes et les feuilles colorées, sont de saison et coûtent souvent moins cher que les fleurs importées.' },
    winter: { name: 'Féerie d’hiver', blurb: 'Bleu glacier, argent et vert sapin.', tip: 'Branches de sapin, cocottes et fleurs blanches se trouvent facilement l’hiver. Ajoutez un ruban de velours dans votre couleur principale pour la chaleur.' },
    vineyard: { name: 'Vignoble toscan', blurb: 'Vin, terracotta, olive et lavande.', tip: 'Branches d’olivier, citrons et lavande font de beaux centres de table durables qui vont avec cette palette.' },
    pastel: { name: 'Pastels printaniers', blurb: 'Lilas, jaune beurre, menthe et bleu bébé.', tip: 'Les pastels ensemble peuvent paraître délavés. Ajoutez une teinte un peu plus soutenue, ou un blanc éclatant, pour que chacun ressorte.' },
    mountain: { name: 'Lac de montagne', blurb: 'Bleu ardoise, pin et une rouille chaude.', tip: 'Laissez la vue mener. Les couleurs du paysage qui vous entoure auront toujours l’air juste dans vos photos.' },
    industrial: { name: 'Loft urbain', blurb: 'Ardoise, cognac et eucalyptus, avec du cuivre.', tip: 'Brique, béton et acier font déjà partie du style. Les couleurs chaudes et les chandelles empêchent un loft de paraître froid.' },
    jewel: { name: 'Tons de pierres précieuses', blurb: 'Saphir, émeraude, améthyste et rubis.', tip: 'Ces tons sont riches : ils ont besoin d’un neutre calme. Des nappes ivoire laissent chaque couleur briller sans rivaliser.' },
    mediterranean: { name: 'Méditerranée', blurb: 'Cobalt, citron et terracotta sur blanc chaulé.', tip: 'Citrons, branches d’olivier et céramique bleue et blanche font des centres de table faciles et abordables pour cette palette.' },
  },
};

export const METAL_WORDS: Record<'es' | 'fr', Record<string, string>> = {
  es: { Gold: 'Dorado', Brass: 'Latón', Copper: 'Cobre', Silver: 'Plateado', 'Brushed silver': 'Plata cepillada', 'Antique gold': 'Oro antiguo' },
  fr: { Gold: 'Or', Brass: 'Laiton', Copper: 'Cuivre', Silver: 'Argent', 'Brushed silver': 'Argent brossé', 'Antique gold': 'Or antique' },
};

export const COLOUR_WORDS: Record<'es' | 'fr', Record<string, string>> = {
  es: {
    White: 'Blanco', Ivory: 'Marfil', Cream: 'Crema', Champagne: 'Champaña', Linen: 'Lino', Oat: 'Avena', Sand: 'Arena', Taupe: 'Topo', Greige: 'Greige', Mushroom: 'Champiñón',
    Stone: 'Piedra', 'Dove grey': 'Gris paloma', 'Silver grey': 'Gris plata', Slate: 'Pizarra', Charcoal: 'Carbón', Black: 'Negro', Mocha: 'Moca', Chocolate: 'Chocolate', Cognac: 'Coñac', Camel: 'Camello',
    Caramel: 'Caramelo', Burlap: 'Yute', Bark: 'Corteza', 'Petal pink': 'Rosa pétalo', Blush: 'Rubor', 'Ballet pink': 'Rosa ballet', 'Dusty rose': 'Rosa empolvado', 'Antique rose': 'Rosa antiguo', Rose: 'Rosa', 'Peony pink': 'Rosa peonía',
    Mauve: 'Malva', 'Dusty mauve': 'Malva empolvado', Fuchsia: 'Fucsia', 'Hot pink': 'Rosa intenso', Raspberry: 'Frambuesa', 'Desert rose': 'Rosa desierto', 'Dusty pink': 'Rosa viejo', Burgundy: 'Borgoña', Merlot: 'Merlot', Wine: 'Vino',
    Ruby: 'Rubí', Cranberry: 'Arándano', 'Cherry red': 'Rojo cereza', Poppy: 'Amapola', Marsala: 'Marsala', Terracotta: 'Terracota', Rust: 'Óxido', 'Burnt orange': 'Naranja quemado', Apricot: 'Albaricoque', Peach: 'Durazno',
    Coral: 'Coral', Tangerine: 'Mandarina', Pumpkin: 'Calabaza', Cinnamon: 'Canela', Clay: 'Barro', Buttercup: 'Botón de oro', 'Butter yellow': 'Amarillo mantequilla', Mustard: 'Mostaza', Marigold: 'Cempasúchil', Ochre: 'Ocre',
    Lemon: 'Limón', Honey: 'Miel', Gold: 'Dorado', Sage: 'Salvia', Eucalyptus: 'Eucalipto', Mint: 'Menta', Seafoam: 'Verde espuma', Pistachio: 'Pistache', Olive: 'Oliva', Moss: 'Musgo',
    Fern: 'Helecho', 'Meadow green': 'Verde pradera', 'Palm green': 'Verde palma', Emerald: 'Esmeralda', 'Hunter green': 'Verde cazador', 'Forest green': 'Verde bosque', Evergreen: 'Verde pino', Pine: 'Pino', Juniper: 'Enebro', 'Bottle green': 'Verde botella',
    Laurel: 'Laurel', 'Baby blue': 'Azul bebé', 'Powder blue': 'Azul cielo', 'Dusty blue': 'Azul empolvado', Cornflower: 'Aciano', 'French blue': 'Azul francés', 'Slate blue': 'Azul pizarra', 'Steel blue': 'Azul acero', Cobalt: 'Cobalto', Sapphire: 'Zafiro',
    Navy: 'Azul marino', 'Midnight blue': 'Azul medianoche', Teal: 'Verde azulado', 'Muted teal': 'Verde azulado suave', Aqua: 'Aqua', Turquoise: 'Turquesa', 'Ice blue': 'Azul hielo', Denim: 'Mezclilla', Periwinkle: 'Vincapervinca', 'Sea blue': 'Azul mar',
    Azure: 'Azul celeste', Lavender: 'Lavanda', Lilac: 'Lila', Wisteria: 'Glicina', Amethyst: 'Amatista', Plum: 'Ciruela', Aubergine: 'Berenjena', Orchid: 'Orquídea', Heather: 'Brezo', Violet: 'Violeta',
    Mulberry: 'Mora', Bougainvillea: 'Bugambilia', 'Lavender grey': 'Gris lavanda',
  },
  fr: {
    White: 'Blanc', Ivory: 'Ivoire', Cream: 'Crème', Champagne: 'Champagne', Linen: 'Lin', Oat: 'Avoine', Sand: 'Sable', Taupe: 'Taupe', Greige: 'Grège', Mushroom: 'Champignon',
    Stone: 'Pierre', 'Dove grey': 'Gris tourterelle', 'Silver grey': 'Gris argent', Slate: 'Ardoise', Charcoal: 'Charbon', Black: 'Noir', Mocha: 'Moka', Chocolate: 'Chocolat', Cognac: 'Cognac', Camel: 'Camel',
    Caramel: 'Caramel', Burlap: 'Jute', Bark: 'Écorce', 'Petal pink': 'Rose pétale', Blush: 'Rose poudré', 'Ballet pink': 'Rose ballerine', 'Dusty rose': 'Vieux rose', 'Antique rose': 'Rose ancien', Rose: 'Rose', 'Peony pink': 'Rose pivoine',
    Mauve: 'Mauve', 'Dusty mauve': 'Mauve poudré', Fuchsia: 'Fuchsia', 'Hot pink': 'Rose vif', Raspberry: 'Framboise', 'Desert rose': 'Rose des sables', 'Dusty pink': 'Rose cendré', Burgundy: 'Bordeaux', Merlot: 'Merlot', Wine: 'Lie-de-vin',
    Ruby: 'Rubis', Cranberry: 'Canneberge', 'Cherry red': 'Rouge cerise', Poppy: 'Coquelicot', Marsala: 'Marsala', Terracotta: 'Terracotta', Rust: 'Rouille', 'Burnt orange': 'Orange brûlé', Apricot: 'Abricot', Peach: 'Pêche',
    Coral: 'Corail', Tangerine: 'Mandarine', Pumpkin: 'Citrouille', Cinnamon: 'Cannelle', Clay: 'Argile', Buttercup: 'Bouton-d’or', 'Butter yellow': 'Jaune beurre', Mustard: 'Moutarde', Marigold: 'Souci', Ochre: 'Ocre',
    Lemon: 'Citron', Honey: 'Miel', Gold: 'Or', Sage: 'Sauge', Eucalyptus: 'Eucalyptus', Mint: 'Menthe', Seafoam: 'Vert d’eau', Pistachio: 'Pistache', Olive: 'Olive', Moss: 'Mousse',
    Fern: 'Fougère', 'Meadow green': 'Vert prairie', 'Palm green': 'Vert palmier', Emerald: 'Émeraude', 'Hunter green': 'Vert chasseur', 'Forest green': 'Vert forêt', Evergreen: 'Vert sapin', Pine: 'Pin', Juniper: 'Genévrier', 'Bottle green': 'Vert bouteille',
    Laurel: 'Laurier', 'Baby blue': 'Bleu bébé', 'Powder blue': 'Bleu poudre', 'Dusty blue': 'Bleu poudré', Cornflower: 'Bleuet', 'French blue': 'Bleu de France', 'Slate blue': 'Bleu ardoise', 'Steel blue': 'Bleu acier', Cobalt: 'Cobalt', Sapphire: 'Saphir',
    Navy: 'Marine', 'Midnight blue': 'Bleu nuit', Teal: 'Sarcelle', 'Muted teal': 'Sarcelle doux', Aqua: 'Aqua', Turquoise: 'Turquoise', 'Ice blue': 'Bleu glacier', Denim: 'Denim', Periwinkle: 'Pervenche', 'Sea blue': 'Bleu océan',
    Azure: 'Azur', Lavender: 'Lavande', Lilac: 'Lilas', Wisteria: 'Glycine', Amethyst: 'Améthyste', Plum: 'Prune', Aubergine: 'Aubergine', Orchid: 'Orchidée', Heather: 'Bruyère', Violet: 'Violet',
    Mulberry: 'Mûre', Bougainvillea: 'Bougainvillier', 'Lavender grey': 'Gris lavande',
  },
};

// A colour's name in the tool's language.
export const colourIn = (lang: ToolLang, english: string) => (lang === 'en' ? english : COLOUR_WORDS[lang][english] ?? english);
