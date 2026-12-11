import type { Faq, SeoMeta } from './types';

// The event landing pages in Spanish and French (birthdays, baby showers,
// galas, quinceañeras, Canada), rendered by app/ui/marketing/translated-event-page.tsx.
// `english` is the English page (hreflang); the Spanish quinceañera page has
// its own layout (/es/pagina-para-quinceanera, app/lib/marketing/es.ts).
//
// Text may use [link](/path) and **bold**.

export type EventPageLang = 'es' | 'fr';

export type TranslatedEventPage = {
  path: string;
  english: string;
  label: string; // footer and breadcrumb name
  seo: SeoMeta;
  eyebrow: string;
  h1: string;
  lead: string;
  occasions: string[];
  themes: { slug: string; desc: string }[];
  blocks: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  faqs: Faq[];
  cta: { title: string; text: string };
};

const LP_ES = '/es/live-party';

const ES: Record<string, TranslatedEventPage> = {
  birthdays: {
    path: '/es/invitacion-de-cumpleanos',
    english: '/events/birthdays',
    label: 'Invitación de cumpleaños',
    seo: {
      title: 'Invitación de cumpleaños gratis con confirmación de asistencia',
      description: 'Crea gratis una página para tu cumpleaños con confirmación de asistencia y número de invitados, y una invitación a juego para enviar por correo, mensaje o WhatsApp.',
      keywords: ['invitación de cumpleaños gratis', 'página web de cumpleaños', 'invitación digital de cumpleaños', 'invitación de cumpleaños con confirmación', 'fiesta infantil confirmación de asistencia', 'invitación de cumpleaños por WhatsApp'],
    },
    eyebrow: 'Páginas de cumpleaños',
    h1: 'Una invitación de cumpleaños gratis, con confirmación incluida',
    lead: 'Envía una invitación de cumpleaños a la que tus invitados puedan responder. MyGala le da a la fiesta su propia página con la hora, el lugar y un botón para confirmar, y una invitación a juego que envías por correo, mensaje o WhatsApp. Es gratis, para un primer añito o unos 50.',
    occasions: ['Fiestas infantiles', 'Primer añito', 'Dulces dieciséis', 'Cumpleaños de 30, 40 y 50', 'Fiestas sorpresa', 'Cumpleaños de los abuelos'],
    themes: [
      { slug: 'sprinkles', desc: 'Pastel, chispas de colores y mucha alegría. Para fiestas infantiles y primeros añitos.' },
      { slug: 'balloons', desc: 'Rojo, azul y dorado con globos y confeti. Divertido y festivo, para cumpleaños de todas las edades.' },
      { slug: 'fun-party', desc: 'Rosa neón, azul y amarillo sobre grafiti. Atrevido, para una fiesta que quiere destacar.' },
      { slug: 'alegria', desc: 'Rosa, lila y dorado. Romántico y alegre, para dulces dieciséis y quinceañeras.' },
      { slug: 'fireworks', desc: 'Fuegos artificiales sobre un cielo de noche. Para una gran celebración.' },
      { slug: 'blessings', desc: 'Marfil, dorado suave y una paloma. Sereno, para celebraciones en familia.' },
    ],
    blocks: [
      {
        heading: 'Lo que tienes gratis',
        bullets: [
          '**Una página para la fiesta** con la fecha, la hora, la dirección y un mapa, una cuenta regresiva y tu mensaje.',
          '**Confirmación con número de invitados,** para que una mamá responda «sí, 1 adulto y 2 niños» de una vez. Ves cada respuesta en tu panel.',
          '**Una invitación a juego** que diseñas en minutos y envías por correo, mensaje o WhatsApp. Ves quién la abrió y quién no ha respondido.',
          '**Mesa de regalos o una nota:** comparte un enlace, o pide «sin regalos, por favor».',
          '**Fotos de tus invitados:** un código QR en la mesa del pastel, y suben sus fotos desde el teléfono. Hasta 50 gratis.',
          '**Preguntas en la confirmación,** como alergias o qué pizza prefieren.',
        ],
      },
      {
        heading: 'Fiestas infantiles, más fáciles',
        bullets: [
          'Los papás confirman por toda la familia, y sabes exactamente cuántos niños vienen para las bolsitas de dulces.',
          'Pon la hora de llegada y de recogida en el programa, para que nadie tenga que preguntar por mensaje.',
          'Agrega una nota para los papás: alergias que conozcas, qué ropa llevar para el brincolín, dónde estacionarse.',
        ],
      },
      {
        heading: '¿Fiesta sorpresa?',
        paragraphs: ['Tu página no aparece en los buscadores a menos que tú lo elijas, así que el festejado no la encontrará por casualidad. Para más tranquilidad, ponle contraseña para que solo la abran los invitados.'],
      },
      {
        heading: '¿Un cumpleaños más grande?',
        paragraphs: [`Para unos 40, 50 o 60 con DJ, agrega peticiones de canciones para que tus invitados voten, una presentación de fotos en vivo en la pantalla y recordatorios por correo una semana antes. Cada función se vende por separado, o todas juntas con [Live Party](${LP_ES}).`],
      },
    ],
    faqs: [
      { q: '¿Hay una página gratis para invitaciones de cumpleaños?', a: 'Sí. En MyGala puedes crear la página de tu fiesta, diseñar una invitación a juego y recibir confirmaciones gratis. Las funciones de pago, como la presentación de fotos, son opcionales.' },
      { q: '¿Cómo confirman los invitados en línea?', a: 'Tocan el enlace de tu invitación, eligen si vienen y cuántas personas, y escriben su nombre. Ves cada respuesta en tu panel.' },
      { q: '¿Puedo enviar la invitación por WhatsApp?', a: 'Sí. Envíala por correo, mensaje de texto o WhatsApp desde tu panel, o copia el enlace y compártelo donde quieras.' },
      { q: '¿Los papás pueden confirmar por sus hijos?', a: 'Sí. Una respuesta cubre a toda la familia, con cuántos adultos y niños vienen.' },
      { q: '¿Puedo hacer la página en español?', a: 'Sí. Elige Español como idioma de tu página y los botones, los títulos, las fechas y el formulario de confirmación aparecen en español.' },
      { q: '¿Puedo mantener la sorpresa?', a: 'Tu página no aparece en los buscadores a menos que elijas mostrarla. Ponle contraseña si quieres que solo la abran los invitados.' },
    ],
    cta: { title: 'Envía tu invitación de cumpleaños hoy', text: 'Elige un tema, agrega los detalles de la fiesta y comparte un solo enlace para las confirmaciones.' },
  },
  'baby-showers': {
    path: '/es/pagina-para-baby-shower',
    english: '/events/baby-showers',
    label: 'Página para baby shower',
    seo: {
      title: 'Página para baby shower con confirmación y mesa de regalos',
      description: 'Crea gratis la página de tu baby shower con confirmación de asistencia, tu mesa de regalos, una invitación a juego y las fotos de todos. Temas para niña, niño o neutral.',
      keywords: ['página para baby shower', 'baby shower con confirmación de asistencia', 'invitación digital de baby shower', 'mesa de regalos baby shower', 'baby shower virtual', 'revelación de género página'],
    },
    eyebrow: 'Páginas para baby shower',
    h1: 'Tu baby shower, con confirmación y mesa de regalos, en un solo enlace',
    lead: 'Dale a tu baby shower su propia página: la fecha y el lugar, un botón para confirmar, tu mesa de regalos y una invitación a juego para enviar por correo, mensaje o WhatsApp. Tus invitados tienen todo en un enlace, y tú sabes exactamente quién viene. Es gratis.',
    occasions: ['Baby showers', 'Revelaciones de género', 'Presentaciones del bebé', 'Baby showers virtuales', 'Baby showers para parejas', 'Baby showers para el segundo bebé'],
    themes: [
      { slug: 'baby-shower-girl', desc: 'Gris suave y rosa con un elefantito, una cigüeña y globos. Para el baby shower de una niña.' },
      { slug: 'baby-shower-neutral', desc: 'Madera clara, azul y lavanda con un móvil de cuna. Para un baby shower antes de la gran revelación.' },
      { slug: 'baby-shower-boy', desc: 'Azul cielo y caramelo con una ballena y olas. Para el baby shower de un niño.' },
      { slug: 'sprinkles', desc: 'Pastel y chispas de colores. Dulce y alegre.' },
      { slug: 'balloons', desc: 'Globos y confeti, para una celebración divertida.' },
      { slug: 'blessings', desc: 'Marfil, dorado suave y una paloma. Sereno, para celebraciones en familia.' },
    ],
    blocks: [
      {
        heading: 'Lo que tienes gratis',
        bullets: [
          '**Un formulario de confirmación** con número de invitados, y una pregunta tuya, como restricciones de comida. Ves cada respuesta en tu panel.',
          '**Tu mesa de regalos,** con el enlace desde tu página y tu propio mensaje: Amazon, Liverpool, una tienda local o la que quieras.',
          '**Una invitación a juego** para enviar por correo, mensaje o WhatsApp, y ver quién la abrió y quién no ha respondido.',
          '**El programa:** llegada, juegos, abrir regalos, la gran revelación.',
          '**Las fotos de tus invitados,** reunidas en tu página con un código QR. Hasta 50 gratis.',
          '**Temas para niña, niño o neutral,** o cualquier otro tema que te guste.',
        ],
      },
      {
        heading: '¿Lo organizas para alguien más?',
        paragraphs: ['Muchos baby showers los organiza una amiga, una hermana o la mamá de la futura mamá. Puedes armar la página, enviar las invitaciones y llevar las confirmaciones, y después compartir las fotos con los papás.'],
      },
      {
        heading: '¿Familia lejos?',
        paragraphs: ['Agrega una transmisión en vivo para que los abuelos y los amigos en otro país vean la apertura de regalos o la revelación, en tu misma página. Y si tu familia habla inglés o francés, publica la página en su idioma.'],
      },
    ],
    faqs: [
      { q: '¿Puedo hacer gratis una página para baby shower con confirmación?', a: 'Sí. Elige un tema de baby shower, agrega tus detalles y recibe confirmaciones gratis en MyGala. También puedes diseñar y enviar una invitación a juego gratis.' },
      { q: '¿Puedo agregar mi mesa de regalos?', a: 'Sí. Agrega una sección de mesa de regalos con enlaces a Amazon, Liverpool o cualquier tienda, y tu mensaje sobre los regalos.' },
      { q: '¿Puedo hacer un baby shower virtual?', a: 'Sí. Agrega una transmisión de YouTube, Zoom u otro servicio, y tus invitados la ven en tu página. La transmisión en vivo cuesta $5.99 CAD por separado, o viene incluida en Live Party.' },
      { q: '¿Alguien más puede organizar la página para los futuros papás?', a: 'Sí. Quien crea la página la administra, y puede compartir el enlace y las fotos con los papás.' },
      { q: '¿Tienen temas neutrales?', a: 'Sí. Hay temas de baby shower para niña, niño y neutral, y puedes usar cualquier otro tema.' },
    ],
    cta: { title: 'Crea la página de tu baby shower', text: 'Elige un tema, agrega tu mesa de regalos y envía tu invitación hoy.' },
  },
  galas: {
    path: '/es/pagina-web-para-gala',
    english: '/events/galas',
    label: 'Página web para gala',
    seo: {
      title: 'Página web para gala, cena de beneficencia o premiación',
      description: 'Una página web para tu gala con confirmación de asistencia, elección de menú, el programa de la noche, logos de patrocinadores, búsqueda de mesa con código QR y transmisión en vivo.',
      keywords: ['página web para gala', 'página para cena de gala', 'página para evento de beneficencia', 'gala benéfica página web', 'confirmación de asistencia gala', 'patrocinadores gala'],
    },
    eyebrow: 'Páginas web para galas',
    h1: 'Una página web para tu gala, tan elegante como la noche',
    lead: 'Una página elegante para tu gala: el programa de la noche, confirmaciones con elección de menú, los logos de tus patrocinadores y un código QR para que los invitados encuentren su mesa en la entrada. Lista en una tarde, sin agencia y sin programador.',
    occasions: ['Galas de beneficencia', 'Premiaciones', 'Galas de fundaciones', 'Galas escolares y de exalumnos', 'Aniversarios de empresa', 'Galas culturales y comunitarias'],
    themes: [
      { slug: 'dinner-gala', desc: 'Azul marino y dorado cálido, sobrio y refinado. Para galas, eventos de beneficencia y cenas formales.' },
      { slug: 'champagne', desc: 'Marfil, dorado champán y rosa palo. Elegante y atemporal.' },
      { slug: 'midnight-botanical', desc: 'Fondo oscuro con flores y follaje. Dramático y sofisticado, para una noche de gala.' },
      { slug: 'summit', desc: 'Limpio y profesional, para conferencias y eventos corporativos.' },
      { slug: 'nexus', desc: 'Moderno y audaz, para lanzamientos y eventos de empresa.' },
      { slug: 'antique', desc: 'Papel envejecido y dorado antiguo. Un tema premium para una noche inolvidable.' },
    ],
    blocks: [
      {
        heading: 'Antes de la gala',
        bullets: [
          '**Confirmaciones con elección de menú:** cada invitado elige res, pescado o vegetariano y anota sus alergias al confirmar, y exportas la lista para el banquete. Gratis.',
          '**El programa de la noche:** recepción, cena, discursos, premios, subasta y baile, con su hora.',
          '**Invitaciones** por correo con seguimiento de apertura, para saber quién falta por responder.',
          '**Código de vestimenta, estacionamiento y accesibilidad** en tus propias secciones.',
          '**Recordatorios por correo** una semana y un día antes, con tu nota sobre el valet o el guardarropa.',
        ],
      },
      {
        heading: 'La noche de la gala',
        bullets: [
          '**Find Your Table:** un letrero con código QR en la entrada, y cada invitado ve su mesa en su teléfono. Nadie se amontona frente al plano, y los cambios de último minuto aparecen al instante.',
          '**Una presentación de fotos en vivo** en las pantallas del salón, con las fotos y los mensajes de tus invitados.',
          '**Una transmisión en vivo** de los discursos o la premiación para quienes no pueden asistir.',
        ],
      },
      {
        heading: 'Reconoce a tus patrocinadores',
        paragraphs: ['Muestra hasta 30 patrocinadores en tu página, cada uno con su logo y una descripción corta. Tus invitados ven la página muchas veces antes de la noche, así que tus patrocinadores se ven mucho más que en un programa impreso. Ideas: [cómo agradecer a padrinos y patrocinadores](/es/blog/como-agradecer-a-padrinos-y-patrocinadores).'],
      },
      {
        heading: 'Bueno saber',
        paragraphs: ['MyGala no vende boletos ni procesa donativos. Usa tu plataforma de boletos o donativos para los pagos, y tu página de MyGala para los detalles, las confirmaciones y la noche misma. Pon tu gala en tu propio dominio, y agrega una contraseña si el evento es solo con invitación.'],
      },
    ],
    faqs: [
      { q: '¿Qué debe tener la página web de una gala?', a: 'La fecha, el lugar y el código de vestimenta, el programa de la noche, una confirmación con elección de menú, tus patrocinadores y detalles prácticos como el estacionamiento. Esa noche, la búsqueda de mesa y una presentación de fotos suman mucho.' },
      { q: '¿Los invitados pueden elegir su menú al confirmar?', a: 'Sí, gratis. Agrega tus opciones de menú y cada invitado elige una para sí y para cada persona que lleva. Exporta la lista para el banquete.' },
      { q: '¿Puedo mostrar los logos de los patrocinadores?', a: 'Sí. Agrega hasta 30 patrocinadores con un logo o una foto y una descripción corta. La sección cuesta $5.99 CAD por separado, o viene incluida en Live Party.' },
      { q: '¿Cómo encuentran su mesa los invitados?', a: 'Con Find Your Table, escanean un letrero con código QR en la entrada, escriben su nombre y ven su mesa. Cuesta $9.99 CAD por separado, o viene incluido en Live Party.' },
      { q: '¿Puedo vender boletos en MyGala?', a: 'No. MyGala no vende boletos ni recibe donativos. Usa tu plataforma de boletos o donativos para los pagos, y MyGala para la página, las confirmaciones y la noche.' },
      { q: '¿Podemos usar el dominio de nuestra organización?', a: 'Sí. Conecta un dominio tuyo, con HTTPS gratis. Cuesta $9.99 CAD por separado, o viene incluido en Live Party.' },
    ],
    cta: { title: 'Lanza la página de tu gala', text: 'Elige un tema elegante, agrega tu programa y tus patrocinadores, y abre las confirmaciones hoy.' },
  },
  canada: {
    path: '/es/pagina-web-para-eventos-en-canada',
    english: '/event-website-builder-canada',
    label: 'Páginas para eventos en Canadá',
    seo: {
      title: 'Páginas web para eventos en Canadá: precios en CAD, en español',
      description: 'Una plataforma canadiense para crear la página de tu boda, fiesta o gala: gratis para empezar, precios en dólares canadienses sin suscripción, y tu página en español, inglés o francés.',
      keywords: ['página web para eventos en Canadá', 'invitaciones digitales Canadá', 'página de boda Canadá', 'confirmación de asistencia Canadá', 'página web bilingüe para evento', 'quinceañera en Canadá'],
    },
    eyebrow: 'Hecho en Canadá',
    h1: 'Páginas para eventos hechas en Canadá, en tu idioma',
    lead: 'MyGala es una empresa canadiense. Crea gratis la página de tu boda, tu fiesta o tu gala, paga en dólares canadienses solo si quieres los extras, y publícala en español, inglés o francés para invitados de aquí y de allá.',
    occasions: ['Bodas en todo Canadá', 'Quinceañeras y XV años', 'Cumpleaños y baby showers', 'Galas y eventos de beneficencia', 'Posadas y fiestas de fin de año', 'Eventos comunitarios y culturales'],
    themes: [
      { slug: 'the-day', desc: 'Peonías marfil y verde salvia con detalles dorados. Clásico y elegante, para bodas.' },
      { slug: 'nature', desc: 'Madera, roble y verde hoja con luz de velas. Para bodas en el bosque, en un granero o al aire libre.' },
      { slug: 'alegria', desc: 'Rosa, lila y dorado. Romántico y alegre, pensado para quinceañeras.' },
      { slug: 'balloons', desc: 'Globos y confeti. Divertido, para cumpleaños de todas las edades.' },
      { slug: 'baby-shower-neutral', desc: 'Madera clara, azul y lavanda. Para un baby shower antes de la gran revelación.' },
      { slug: 'dinner-gala', desc: 'Azul marino y dorado. Para galas y cenas formales.' },
    ],
    blocks: [
      {
        heading: 'Por qué las familias en Canadá eligen MyGala',
        bullets: [
          '**Precios en dólares canadienses.** Sin tipo de cambio ni sorpresas en tu tarjeta. Crear tu página, las invitaciones y las confirmaciones es gratis; las funciones de pago son un solo pago en CAD, más impuestos.',
          `**Sin suscripción.** Pagas una vez por una página de evento, por 12 meses, y solo por los eventos que lo necesitan. Mira [Live Party](${LP_ES}).`,
          '**En español, inglés o francés.** Cada botón, título, fecha, el formulario de confirmación y los recordatorios por correo cambian de idioma. Tus abuelos la leen en español; tus amigos canadienses, en inglés o en francés.',
          '**Una empresa canadiense,** que entiende las bodas en invierno, los fines de semana en la cabaña y las familias repartidas entre Canadá y América Latina.',
          '**Tu propio dominio .ca** si quieres, con HTTPS gratis.',
        ],
      },
      {
        heading: 'Todo en un enlace',
        bullets: [
          'Confirmaciones con número de invitados, menú y alergias, listas para el banquete.',
          'Invitaciones, reserva la fecha y agradecimientos por correo, mensaje o WhatsApp, gratis.',
          'Tu programa, el lugar con mapa, la mesa de regalos y el código de vestimenta.',
          'Las fotos de tus invitados con un código QR, y una presentación en vivo en la pantalla.',
          'Plano de mesas con QR, peticiones de canciones, transmisión en vivo y recordatorios, cuando los quieras.',
        ],
      },
      {
        heading: '¿Familia en otro país?',
        paragraphs: ['Tus invitados pueden abrir tu página, confirmar y compartir fotos desde cualquier país. Agrega una transmisión en vivo para que la familia que no puede viajar vea la ceremonia, y solo tú pagas, en dólares canadienses.'],
      },
    ],
    faqs: [
      { q: '¿MyGala es una empresa canadiense?', a: 'Sí. MyGala es una plataforma canadiense para páginas de eventos, invitaciones y confirmaciones de asistencia.' },
      { q: '¿Los precios están en dólares canadienses?', a: 'Sí. Crear una página es gratis. Live Party cuesta $49.99 CAD, y cada función por separado $5.99 o $9.99 CAD, un solo pago por página de evento, más impuestos.' },
      { q: '¿Mi página puede estar en español?', a: 'Sí. Elige Español como idioma de tu página y todo lo que escribe MyGala, del formulario de confirmación a las fechas y los recordatorios, aparece en español.' },
      { q: '¿Puedo usar un dominio .ca?', a: 'Sí. Conecta cualquier dominio tuyo, incluido .ca, con HTTPS gratis. Cuesta $9.99 CAD por separado, o viene incluido en Live Party.' },
      { q: '¿Hay una cuota mensual?', a: 'No. Las funciones de pago son un solo pago por página de evento, por 12 meses. Sin suscripción y sin guardar tu tarjeta.' },
      { q: '¿Mis invitados fuera de Canadá pueden usar mi página?', a: 'Sí. Tus invitados pueden abrir tu página, confirmar y compartir fotos desde cualquier país. Solo los precios que tú pagas están en dólares canadienses.' },
    ],
    cta: { title: 'Crea la página de tu evento', text: 'Gratis para empezar, con precios en CAD, y en español, inglés o francés.' },
  },
};

const FR: Record<string, TranslatedEventPage> = {
  birthdays: {
    path: '/fr/invitation-anniversaire',
    english: '/events/birthdays',
    label: 'Invitation d’anniversaire',
    seo: {
      title: 'Invitation d’anniversaire gratuite en ligne, avec réponses',
      description: 'Créez gratuitement une page pour votre fête d’anniversaire avec les réponses et le nombre d’invités, et une invitation assortie à envoyer par courriel, texto ou WhatsApp.',
      keywords: ['invitation anniversaire gratuite', 'site web anniversaire', 'invitation d’anniversaire en ligne', 'invitation anniversaire avec réponse', 'fête d’enfant réponses', 'invitation anniversaire numérique'],
    },
    eyebrow: 'Pages d’anniversaire',
    h1: 'Une invitation d’anniversaire gratuite, avec les réponses incluses',
    lead: 'Envoyez une invitation d’anniversaire à laquelle vos invités peuvent vraiment répondre. MyGala donne à la fête sa propre page avec l’heure, le lieu et un bouton pour répondre, et une invitation assortie à envoyer par courriel, texto ou WhatsApp. C’est gratuit, pour un premier anniversaire comme pour un 50e.',
    occasions: ['Fêtes d’enfants', 'Premier anniversaire', 'Sweet 16 et 18 ans', '30e, 40e et 50e anniversaires', 'Fêtes surprises', 'Anniversaires des grands-parents'],
    themes: [
      { slug: 'sprinkles', desc: 'Pastel et confettis de couleur. Pour les fêtes d’enfants et les premiers anniversaires.' },
      { slug: 'balloons', desc: 'Rouge, bleu et doré avec ballons et confettis. Festif, pour tous les âges.' },
      { slug: 'fun-party', desc: 'Rose néon, bleu et jaune sur graffiti. Audacieux, pour une fête qui se démarque.' },
      { slug: 'alegria', desc: 'Rose, lilas et doré. Romantique et joyeux, pour un sweet 16 ou une quinceañera.' },
      { slug: 'fireworks', desc: 'Des feux d’artifice dans un ciel de nuit. Pour une grande célébration.' },
      { slug: 'blessings', desc: 'Ivoire, or doux et une colombe. Serein, pour les fêtes en famille.' },
    ],
    blocks: [
      {
        heading: 'Ce que vous obtenez, gratuitement',
        bullets: [
          '**Une page pour la fête** avec la date, l’heure, l’adresse et une carte, un compte à rebours et votre message.',
          '**Des réponses avec le nombre d’invités,** pour qu’un parent réponde « oui, 1 adulte et 2 enfants » d’un coup. Chaque réponse s’affiche dans votre tableau de bord.',
          '**Une invitation assortie** que vous créez en quelques minutes et envoyez par courriel, texto ou WhatsApp. Voyez qui l’a ouverte et qui n’a pas répondu.',
          '**Une liste de souhaits ou une note :** un lien vers une liste de cadeaux, ou « pas de cadeaux, s’il vous plaît ».',
          '**Les photos des invités :** un code QR sur la table du gâteau, et vos invités ajoutent leurs photos depuis leur téléphone. Jusqu’à 50 gratuitement.',
          '**Des questions dans la réponse,** comme les allergies ou le choix de pizza.',
        ],
      },
      {
        heading: 'Les fêtes d’enfants, simplifiées',
        bullets: [
          'Les parents répondent pour toute la famille, et vous savez exactement combien d’enfants viennent pour les sacs-surprises.',
          'Mettez l’heure d’arrivée et de départ dans l’horaire, pour que personne n’ait à texter pour demander.',
          'Ajoutez une note pour les parents : allergies connues, quoi porter pour le château gonflable, où se stationner.',
        ],
      },
      {
        heading: 'Une fête surprise?',
        paragraphs: ['Votre page n’apparaît pas dans les moteurs de recherche à moins que vous le choisissiez : la personne fêtée ne tombera pas dessus par hasard. Pour plus de tranquillité, ajoutez un mot de passe pour que seuls les invités puissent l’ouvrir.'],
      },
      {
        heading: 'Un plus gros anniversaire?',
        paragraphs: ['Pour un 40e, un 50e ou un 60e avec DJ, ajoutez les demandes de chansons pour que vos invités votent, un diaporama photo en direct à l’écran et des rappels par courriel la semaine avant. Chaque fonction est offerte seule, ou toutes ensemble avec Live Party.'],
      },
    ],
    faqs: [
      { q: 'Existe-t-il un site gratuit pour les invitations d’anniversaire?', a: 'Oui. Sur MyGala, vous pouvez créer la page de votre fête, concevoir une invitation assortie et recevoir les réponses gratuitement. Les fonctions payantes, comme le diaporama photo, sont facultatives.' },
      { q: 'Comment les invités répondent-ils en ligne?', a: 'Ils touchent le lien de votre invitation, indiquent s’ils viennent et combien de personnes, et ajoutent leur nom. Vous voyez chaque réponse dans votre tableau de bord.' },
      { q: 'Puis-je envoyer l’invitation par texto ou WhatsApp?', a: 'Oui. Envoyez-la par courriel, texto ou WhatsApp depuis votre tableau de bord, ou copiez le lien et partagez-le où vous voulez.' },
      { q: 'Les parents peuvent-ils répondre pour leurs enfants?', a: 'Oui. Une réponse couvre toute la famille, avec le nombre d’adultes et d’enfants.' },
      { q: 'Puis-je faire la page en français?', a: 'Oui. Choisissez Français comme langue de votre page, et les boutons, les titres, les dates et le formulaire de réponse s’affichent en français.' },
      { q: 'Puis-je garder la surprise?', a: 'Votre page n’apparaît pas dans les moteurs de recherche à moins que vous choisissiez de l’afficher. Ajoutez un mot de passe si vous voulez que seuls vos invités puissent l’ouvrir.' },
    ],
    cta: { title: 'Envoyez votre invitation d’anniversaire aujourd’hui', text: 'Choisissez un thème, ajoutez les détails de la fête et partagez un seul lien pour les réponses.' },
  },
  'baby-showers': {
    path: '/fr/site-baby-shower',
    english: '/events/baby-showers',
    label: 'Site de baby shower',
    seo: {
      title: 'Site de baby shower avec réponses et liste de cadeaux',
      description: 'Créez gratuitement le site de votre baby shower avec les réponses des invités, votre liste de cadeaux, une invitation assortie et les photos de tous. Thèmes fille, garçon ou neutre.',
      keywords: ['site baby shower', 'baby shower avec réponses', 'invitation baby shower en ligne', 'liste de cadeaux baby shower', 'baby shower virtuel', 'fête de dévoilement du sexe'],
    },
    eyebrow: 'Sites de baby shower',
    h1: 'Votre baby shower, avec les réponses et la liste de cadeaux, en un seul lien',
    lead: 'Donnez à votre baby shower sa propre page : la date et le lieu, un bouton pour répondre, votre liste de cadeaux et une invitation assortie à envoyer par courriel, texto ou WhatsApp. Vos invités ont tout en un lien, et vous savez exactement qui vient. C’est gratuit.',
    occasions: ['Baby showers', 'Dévoilements du sexe', 'Présentations du bébé', 'Baby showers virtuels', 'Baby showers pour couples', 'Pour un deuxième bébé'],
    themes: [
      { slug: 'baby-shower-girl', desc: 'Gris doux et rose avec un petit éléphant, une cigogne et des ballons. Pour le baby shower d’une fille.' },
      { slug: 'baby-shower-neutral', desc: 'Bois clair, bleu et lavande avec un mobile de bébé. Pour un baby shower avant le grand dévoilement.' },
      { slug: 'baby-shower-boy', desc: 'Bleu ciel et caramel avec une baleine et des vagues. Pour le baby shower d’un garçon.' },
      { slug: 'sprinkles', desc: 'Pastel et confettis de couleur. Doux et joyeux.' },
      { slug: 'balloons', desc: 'Ballons et confettis, pour une fête amusante.' },
      { slug: 'blessings', desc: 'Ivoire, or doux et une colombe. Serein, pour les fêtes en famille.' },
    ],
    blocks: [
      {
        heading: 'Ce que vous obtenez, gratuitement',
        bullets: [
          '**Un formulaire de réponse** avec le nombre d’invités, et une question à vous, comme les restrictions alimentaires. Vous voyez chaque réponse dans votre tableau de bord.',
          '**Votre liste de cadeaux,** liée depuis votre page avec votre message : Amazon, Babylist, une boutique locale ou autre.',
          '**Une invitation assortie** à envoyer par courriel, texto ou WhatsApp, et voir qui l’a ouverte et qui n’a pas répondu.',
          '**L’horaire :** arrivée, jeux, ouverture des cadeaux, le grand dévoilement.',
          '**Les photos des invités,** réunies sur votre page avec un code QR. Jusqu’à 50 gratuitement.',
          '**Des thèmes fille, garçon ou neutre,** ou tout autre thème qui vous plaît.',
        ],
      },
      {
        heading: 'Vous l’organisez pour quelqu’un d’autre?',
        paragraphs: ['Beaucoup de baby showers sont organisés par une amie, une sœur ou la mère de la future maman. Vous pouvez bâtir la page, envoyer les invitations et suivre les réponses, puis partager les photos des invités avec les parents.'],
      },
      {
        heading: 'De la famille au loin?',
        paragraphs: ['Ajoutez une diffusion en direct pour que les grands-parents et les amis à l’étranger voient l’ouverture des cadeaux ou le dévoilement, sur votre page. Et si votre famille parle anglais ou espagnol, publiez la page dans sa langue.'],
      },
    ],
    faqs: [
      { q: 'Puis-je créer gratuitement un site de baby shower avec réponses?', a: 'Oui. Choisissez un thème de baby shower, ajoutez vos détails et recevez les réponses gratuitement sur MyGala. Vous pouvez aussi concevoir et envoyer une invitation assortie gratuitement.' },
      { q: 'Puis-je ajouter ma liste de cadeaux?', a: 'Oui. Ajoutez une section de liste de cadeaux avec des liens vers Amazon, Babylist ou n’importe quelle boutique, et votre message.' },
      { q: 'Puis-je organiser un baby shower virtuel?', a: 'Oui. Ajoutez une diffusion de YouTube, Zoom ou un autre service, et vos invités la regardent sur votre page. La diffusion en direct est offerte seule à 5,99 $ CA, ou incluse dans Live Party.' },
      { q: 'Quelqu’un d’autre peut-il gérer la page pour les futurs parents?', a: 'Oui. La personne qui crée la page la gère, et peut partager le lien et les photos avec les parents.' },
      { q: 'Avez-vous des thèmes neutres?', a: 'Oui. Il y a des thèmes de baby shower fille, garçon et neutre, et vous pouvez utiliser n’importe quel autre thème.' },
    ],
    cta: { title: 'Créez la page de votre baby shower', text: 'Choisissez un thème, ajoutez votre liste de cadeaux et envoyez votre invitation aujourd’hui.' },
  },
  quinceaneras: {
    path: '/fr/site-quinceanera',
    english: '/events/quinceaneras',
    label: 'Site de quinceañera',
    seo: {
      title: 'Site de quinceañera avec réponses, en français ou en espagnol',
      description: 'Créez le site de la quinceañera avec les réponses des invités, l’horaire de la messe et de la fête, les padrinos, les demandes de chansons et les photos, en français, en espagnol ou en anglais.',
      keywords: ['site quinceañera', 'quinceañera Québec', 'invitation quinceañera en ligne', 'quinceañera réponses', 'XV años site web', 'fête des 15 ans'],
    },
    eyebrow: 'Sites de quinceañera',
    h1: 'Un site de quinceañera pour toute la famille, en français ou en espagnol',
    lead: 'Donnez à sa quinceañera sa propre page : la messe et la réception, un bouton pour répondre, les padrinos qui ont rendu la fête possible et un endroit pour les photos de tous. Publiez-la en français, en espagnol ou en anglais, et envoyez une invitation assortie par WhatsApp. C’est gratuit pour commencer.',
    occasions: ['Quinceañeras', 'XV años', 'Fêtes des 15 ans', 'Sweet 16', 'Présentations', 'Bar et bat mitzvahs'],
    themes: [
      { slug: 'alegria', desc: 'Rose, lilas et doré. Romantique et joyeux, pensé pour les quinceañeras.' },
      { slug: 'blessings', desc: 'Ivoire, or doux et une colombe. Serein, pour une fête avec messe et beaucoup de famille.' },
      { slug: 'fun-party', desc: 'Rose néon, bleu et jaune sur graffiti. Audacieux, pour une quinceañera qui se démarque.' },
      { slug: 'balloons', desc: 'Rouge, bleu et doré avec ballons et confettis. Festif.' },
      { slug: 'sprinkles', desc: 'Pastel et confettis de couleur. Doux et joyeux.' },
      { slug: 'fireworks', desc: 'Des feux d’artifice dans un ciel de nuit. Pour une grande célébration.' },
    ],
    blocks: [
      {
        heading: 'Tout pour le grand jour',
        bullets: [
          '**L’horaire :** la messe ou la cérémonie, les photos, l’entrée, la valse, le souper et la danse, chacun avec son heure et son lieu.',
          '**Des réponses avec le nombre d’invités,** pour que chaque famille réponde une fois. Demandez aussi le choix de repas et les allergies.',
          '**Une invitation assortie** à envoyer par WhatsApp, texto ou courriel, gratuitement. Voyez qui l’a ouverte et qui n’a pas répondu.',
          '**Les photos des invités** de chaque téléphone, avec un code QR sur les tables. Jusqu’à 50 gratuitement.',
          '**Une liste de cadeaux ou une note,** y compris une « pluie d’enveloppes » si vous préférez.',
        ],
      },
      {
        heading: 'En français, en espagnol, ou les deux',
        paragraphs: ['Choisissez la langue de votre page et chaque bouton, titre, date et le formulaire de réponse changent de langue. Grand-maman la lit en espagnol; ses amies d’école, en français. Les rappels par courriel partent dans la même langue. [Ver en español](/es/pagina-para-quinceanera).'],
      },
      {
        heading: 'Remerciez les padrinos',
        paragraphs: ['Montrez chaque padrino et chaque madrina sur la page avec une photo ou un logo et ce qu’ils ont offert : la robe, le gâteau, la dernière poupée, la musique. Une belle façon de les remercier devant tout le monde. Lisez [comment remercier vos commanditaires](/fr/blog/remercier-commanditaires-gala).'],
      },
      {
        heading: 'Pour la fête',
        bullets: [
          '**Demandes de chansons :** les invités demandent et votent pour les chansons, et le DJ suit la liste en direct.',
          '**Un diaporama photo en direct** à l’écran de la salle, avec les photos des invités au moment même.',
          '**Find Your Table :** une affiche avec code QR à l’entrée, et chaque invité voit sa table sur son téléphone.',
          '**Une diffusion en direct** pour la famille qui ne peut pas voyager.',
        ],
        paragraphs: ['Chaque fonction est offerte seule, ou toutes ensemble avec Live Party.'],
      },
    ],
    faqs: [
      { q: 'Puis-je créer un site de quinceañera en espagnol?', a: 'Oui. Choisissez Español comme langue de votre page, et tout ce que MyGala écrit sur la page, des boutons au formulaire de réponse et aux dates, s’affiche en espagnol. Le français et l’anglais sont aussi offerts.' },
      { q: 'Puis-je envoyer l’invitation par WhatsApp?', a: 'Oui. Concevez l’invitation gratuitement et envoyez-la par WhatsApp, texto ou courriel, ou partagez le lien de la page où vous voulez.' },
      { q: 'Puis-je afficher les padrinos sur la page?', a: 'Oui. La section Commanditaires montre chaque padrino avec une photo ou un logo et un mot de remerciement. Elle est offerte seule à 5,99 $ CA, ou incluse dans Live Party.' },
      { q: 'Puis-je montrer la messe et la réception séparément?', a: 'Oui. Ajoutez chaque moment de la journée à l’horaire de l’événement, avec son heure et son lieu.' },
      { q: 'Est-ce gratuit?', a: 'Oui : créer la page, envoyer les invitations et recevoir les réponses est gratuit. Les fonctions payantes comme les demandes de chansons et le diaporama photo sont facultatives.' },
    ],
    cta: { title: 'Créez la page de sa quinceañera', text: 'Choisissez un thème, la langue de la page, et envoyez l’invitation par WhatsApp.' },
  },
  galas: {
    path: '/fr/site-web-gala',
    english: '/events/galas',
    label: 'Site web de gala',
    seo: {
      title: 'Site web de gala pour soirées-bénéfice et remises de prix',
      description: 'Un site web pour votre gala avec les réponses, le choix de repas, le programme de la soirée, les logos des commanditaires, la recherche de table par code QR et une diffusion en direct.',
      keywords: ['site web gala', 'site de gala', 'site soirée-bénéfice', 'page gala de bienfaisance', 'réponses gala', 'commanditaires gala', 'plan de table gala code QR'],
    },
    eyebrow: 'Sites web de gala',
    h1: 'Un site web de gala aussi soigné que la soirée elle-même',
    lead: 'Une page élégante pour votre gala : le programme de la soirée, les réponses avec le choix de repas, les logos de vos commanditaires et un code QR pour que les invités trouvent leur table à l’entrée. Prête en un après-midi, sans agence et sans programmeur.',
    occasions: ['Galas de bienfaisance', 'Soirées-bénéfice', 'Remises de prix', 'Galas de fondations', 'Galas scolaires et d’anciens', 'Anniversaires d’entreprise'],
    themes: [
      { slug: 'dinner-gala', desc: 'Bleu marine et or chaud, sobre et raffiné. Pour les galas, les soirées-bénéfice et les soupers officiels.' },
      { slug: 'champagne', desc: 'Ivoire, or champagne et rose pâle. Élégant et intemporel.' },
      { slug: 'midnight-botanical', desc: 'Fond sombre avec fleurs et feuillage. Dramatique et raffiné, pour une soirée de gala.' },
      { slug: 'summit', desc: 'Net et professionnel, pour les congrès et les événements d’entreprise.' },
      { slug: 'nexus', desc: 'Moderne et audacieux, pour les lancements et les événements d’entreprise.' },
      { slug: 'antique', desc: 'Papier vieilli et or antique. Un thème premium pour une soirée inoubliable.' },
    ],
    blocks: [
      {
        heading: 'Avant le gala',
        bullets: [
          '**Des réponses avec le choix de repas :** les invités choisissent bœuf, poisson ou végétarien et notent leurs allergies en répondant, et vous exportez la liste pour le traiteur. Gratuit.',
          '**Le programme de la soirée :** cocktail, souper, discours, prix, encan et danse, avec l’heure.',
          '**Des invitations** par courriel avec suivi d’ouverture, pour savoir qui n’a pas encore répondu.',
          '**Code vestimentaire, stationnement et accessibilité** dans vos propres sections.',
          '**Des rappels par courriel** une semaine et un jour avant, avec votre note sur le valet ou le vestiaire.',
        ],
      },
      {
        heading: 'Le soir du gala',
        bullets: [
          '**Find Your Table :** une affiche avec code QR à l’entrée, et chaque invité voit sa table sur son téléphone. Pas d’attroupement devant le plan de table, et les changements de dernière minute sont en direct.',
          '**Un diaporama photo en direct** sur les écrans de la salle, avec les photos et les messages des invités.',
          '**Une diffusion en direct** des discours ou de la remise de prix pour ceux qui ne peuvent pas être là.',
        ],
      },
      {
        heading: 'Reconnaissez vos commanditaires',
        paragraphs: ['Affichez jusqu’à 30 commanditaires sur votre page, chacun avec son logo et une courte description. Vos invités consultent la page souvent avant la soirée : vos commanditaires sont vus bien plus que dans un programme imprimé. Des idées : [comment remercier vos commanditaires](/fr/blog/remercier-commanditaires-gala).'],
      },
      {
        heading: 'Bon à savoir',
        paragraphs: ['MyGala ne vend pas de billets et ne traite pas de dons. Gardez votre plateforme de billetterie ou de dons pour les paiements, et utilisez votre page MyGala pour les détails, les réponses et la soirée elle-même. Mettez votre gala sur votre propre domaine, et ajoutez un mot de passe pour un événement sur invitation seulement.'],
      },
    ],
    faqs: [
      { q: 'Que doit contenir le site web d’un gala?', a: 'La date, le lieu et le code vestimentaire, le programme de la soirée, une réponse avec le choix de repas, vos commanditaires et les détails pratiques comme le stationnement. Le soir même, la recherche de table et un diaporama photo ajoutent beaucoup.' },
      { q: 'Les invités peuvent-ils choisir leur repas en répondant?', a: 'Oui, gratuitement. Ajoutez vos choix de repas, et chaque invité en choisit un pour lui et pour chaque personne qui l’accompagne. Exportez la liste pour votre traiteur.' },
      { q: 'Puis-je afficher les logos des commanditaires?', a: 'Oui. Ajoutez jusqu’à 30 commanditaires avec un logo ou une photo et une courte description. La section est offerte seule à 5,99 $ CA, ou incluse dans Live Party.' },
      { q: 'Comment les invités trouvent-ils leur table?', a: 'Avec Find Your Table, ils scannent une affiche avec code QR à l’entrée, tapent leur nom et voient leur table. Offert seul à 9,99 $ CA, ou inclus dans Live Party.' },
      { q: 'Puis-je vendre des billets sur MyGala?', a: 'Non. MyGala ne vend pas de billets et ne reçoit pas de dons. Utilisez votre plateforme de billetterie ou de dons pour les paiements, et MyGala pour la page, les réponses et la soirée.' },
      { q: 'Pouvons-nous utiliser le domaine de notre organisme?', a: 'Oui. Connectez un domaine qui vous appartient, avec HTTPS gratuit. Offert seul à 9,99 $ CA, ou inclus dans Live Party.' },
    ],
    cta: { title: 'Lancez le site de votre gala', text: 'Choisissez un thème élégant, ajoutez votre programme et vos commanditaires, et ouvrez les réponses aujourd’hui.' },
  },
  canada: {
    path: '/fr/createur-de-site-evenement-canada',
    english: '/event-website-builder-canada',
    label: 'Créateur de site d’événement au Canada',
    seo: {
      title: 'Créateur de site d’événement au Canada : prix en $ CA, en français',
      description: 'Un créateur de site d’événement canadien pour les mariages, les fêtes et les galas : gratuit pour commencer, prix en dollars canadiens sans abonnement, et des pages en français ou en anglais.',
      keywords: ['créateur de site d’événement Canada', 'site web événement Canada', 'site de mariage Canada', 'réponses aux invitations en ligne', 'site d’événement bilingue', 'site web mariage Québec'],
    },
    eyebrow: 'Fait au Canada',
    h1: 'Le créateur de site d’événement fait au Canada',
    lead: 'MyGala est une entreprise canadienne. Créez gratuitement la page de votre mariage, de votre fête ou de votre gala, payez en dollars canadiens seulement si vous voulez les extras, et publiez en français ou en anglais pour des invités d’un océan à l’autre.',
    occasions: ['Mariages, de Tofino à St. John’s', 'Fins de semaine au chalet', 'Anniversaires et baby showers', 'Galas et soirées-bénéfice', 'Partys de Noël d’entreprise', 'Événements communautaires et culturels'],
    themes: [
      { slug: 'antique', desc: 'Papier vieilli et or antique. Un thème premium romantique, avec invitation et articles imprimables assortis.' },
      { slug: 'the-day', desc: 'Pivoines ivoire et verdure de sauge, avec des touches dorées. Classique et raffiné, pour les mariages.' },
      { slug: 'nature', desc: 'Noyer, chêne et vert feuille à la lueur des chandelles. Pour les mariages en forêt, dans une grange ou en plein air.' },
      { slug: 'balloons', desc: 'Ballons et confettis. Festif, pour les anniversaires de tous les âges.' },
      { slug: 'dinner-gala', desc: 'Bleu marine et or. Pour les galas et les soupers officiels.' },
      { slug: 'white-christmas', desc: 'Blanc d’hiver et douceur des Fêtes. Pour les partys de Noël.' },
    ],
    blocks: [
      {
        heading: 'Pourquoi les hôtes canadiens choisissent MyGala',
        bullets: [
          '**Des prix en dollars canadiens.** Pas de taux de change ni de surprise sur votre carte. Créer votre page, les invitations et les réponses est gratuit; les fonctions payantes sont un seul paiement en $ CA, plus les taxes applicables.',
          '**Sans abonnement.** Payez une fois pour une page d’événement, pour 12 mois, et seulement pour les événements qui en ont besoin.',
          '**En français et en anglais.** Publiez votre page en français canadien, en anglais ou en espagnol. Chaque bouton, titre, date, le formulaire de réponse et les rappels par courriel changent de langue. [Voir MyGala en français](/fr).',
          '**Une entreprise canadienne,** qui bâtit pour les événements d’ici : mariages d’hiver, fins de semaine au chalet et épluchettes de blé d’Inde compris.',
          '**Votre propre domaine .ca** si vous le voulez, comme notremariage.ca, avec HTTPS gratuit.',
        ],
      },
      {
        heading: 'Tout en un seul lien',
        bullets: [
          'Des réponses avec le nombre d’invités, le choix de repas et les allergies, prêtes pour votre traiteur.',
          'Invitations, « réservez la date » et cartes de remerciement par courriel, texto ou WhatsApp, gratuitement.',
          'Votre horaire, le lieu avec une carte, la liste de cadeaux et le code vestimentaire.',
          'Les photos des invités recueillies avec un code QR, et un diaporama en direct à l’écran.',
          'Un plan de table à code QR, des demandes de chansons, une diffusion en direct et des rappels quand vous le voulez.',
        ],
      },
      {
        heading: 'La confidentialité, à la canadienne',
        paragraphs: ['Votre page n’apparaît pas dans les moteurs de recherche à moins que vous le choisissiez, et vous pouvez ajouter un mot de passe pour un événement sur invitation seulement. Les visiteurs du Québec sont consultés avant toute utilisation de témoins d’analyse ou de publicité.'],
      },
    ],
    faqs: [
      { q: 'MyGala est-elle une entreprise canadienne?', a: 'Oui. MyGala est une plateforme canadienne de pages d’événement, d’invitations et de réponses en ligne.' },
      { q: 'Les prix sont-ils en dollars canadiens?', a: 'Oui. Créer une page est gratuit. Live Party coûte 49,99 $ CA, et chaque fonction seule 5,99 $ ou 9,99 $ CA, un seul paiement par page d’événement, plus les taxes applicables.' },
      { q: 'Ma page d’événement peut-elle être en français?', a: 'Oui. Choisissez Français comme langue de votre page, et tout ce que MyGala écrit, du formulaire de réponse aux dates et aux rappels par courriel, s’affiche en français.' },
      { q: 'Puis-je utiliser un domaine .ca?', a: 'Oui. Connectez n’importe quel domaine qui vous appartient, y compris un .ca, avec HTTPS gratuit. Offert seul à 9,99 $ CA, ou inclus dans Live Party.' },
      { q: 'Y a-t-il des frais mensuels?', a: 'Non. Les fonctions payantes sont un seul paiement pour une page d’événement, valable 12 mois. Pas d’abonnement, et aucune carte gardée en dossier.' },
      { q: 'Les invités à l’extérieur du Canada peuvent-ils utiliser ma page?', a: 'Oui. Vos invités peuvent ouvrir votre page, répondre et partager des photos de partout. Seuls les prix que vous payez sont en dollars canadiens.' },
    ],
    cta: { title: 'Créez votre page d’événement canadienne', text: 'Gratuit pour commencer, en dollars canadiens, et prêt en français ou en anglais.' },
  },
};

export const EVENT_PAGES_I18N: Record<EventPageLang, Record<string, TranslatedEventPage>> = { es: ES, fr: FR };

// Every translated page, for the sitemap, footers and llms.txt.
export const ALL_EVENT_PAGES_I18N = (['es', 'fr'] as const).flatMap((lang) => Object.values(EVENT_PAGES_I18N[lang]).map((page) => ({ lang, page })));

// The Spanish and French versions of an English page (hreflang).
export function translationsOf(englishPath: string): { es?: string; fr?: string } {
  const out: { es?: string; fr?: string } = {};
  for (const { lang, page } of ALL_EVENT_PAGES_I18N) if (page.english === englishPath) out[lang] = page.path;
  if (englishPath === '/events/quinceaneras') out.es = '/es/pagina-para-quinceanera';
  return out;
}
