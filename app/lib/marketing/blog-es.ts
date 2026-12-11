import type { TranslatedPost } from './blog-i18n';

// The blog in Spanish (app/lib/marketing/blog-i18n.ts): the English articles
// (app/lib/marketing/blog.ts) translated, newest first. `en` is the English slug.

import type { ArticleSection } from './blog';

// The free planning tools, in this language, so each tool's article links to the others.
const TOOLS = [
  { path: '/es/blog/calculadora-de-presupuesto-de-boda', name: 'Calculadora de presupuesto de boda', text: 'Reparte tu presupuesto entre cada parte de tu boda, con tus prioridades.' },
  { path: '/es/blog/cuantos-invitados-vendran', name: 'Calculadora de invitados', text: 'Calcula cuántas de las personas que invitas probablemente vendrán, y si caben en tu lugar.' },
  { path: '/es/blog/calculadora-fecha-limite-confirmacion', name: 'Calculadora de fecha límite de confirmación', text: 'Obtén tu fecha límite y cuándo enviar los reserva la fecha, las invitaciones y los recordatorios.' },
  { path: '/es/blog/paleta-de-colores-de-boda', name: 'Generador de paletas de colores de boda', text: 'Elige un estilo y un color que te encante, y obtén una paleta que combine.' },
];

function moreTools(except: string): ArticleSection {
  return {
    heading: 'Más herramientas gratis para planear',
    blocks: [
      { type: 'list', items: TOOLS.filter((t) => t.path !== except).map((t) => `**[${t.name}](${t.path}):** ${t.text}`).concat('**[Todas las guías](/es/blog)**') },
    ],
  };
}

export const BLOG_ES: TranslatedPost[] = [
  {
    slug: 'como-transmitir-una-boda-en-vivo',
    en: 'how-to-livestream-a-wedding',
    seo: {
      title: 'Cómo transmitir una boda en vivo para los invitados que no pueden ir',
      description: 'Cómo transmitir en vivo la ceremonia de tu boda con YouTube, Zoom, Vimeo o Facebook, qué necesitas el día y cómo poner la transmisión en tu página de boda.',
      keywords: ['cómo transmitir una boda en vivo', 'transmisión en vivo de boda', 'boda en vivo por YouTube', 'boda por Zoom', 'transmitir ceremonia de boda', 'invitados virtuales boda'],
    },
    eyebrow: 'Transmisión en vivo',
    title: 'Cómo transmitir una boda en vivo para los invitados que no pueden ir',
    lead: 'Una abuela que no puede viajar, amigos en otro país, una prima con un recién nacido: algunas personas que quieres no podrán estar en tu boda. Una transmisión en vivo les permite ver la ceremonia mientras sucede. Te contamos cómo elegir un servicio, qué necesitas el día y cómo poner la transmisión en tu página de boda para que tus invitados la encuentren fácil.',
    summary: 'Elige un servicio de transmisión, prepárate para el día y pon la transmisión en tu página de boda.',
    cardImage: '/images/blog/livestream-how-it-works-es.jpg',
    cardAlt: 'Una cámara transmite la ceremonia a YouTube, Vimeo o Zoom, y los invitados lejanos la ven en vivo en la página de los novios',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/livestream-how-it-works-es.svg', alt: 'Una cámara transmite la ceremonia a un servicio como YouTube, Vimeo o Zoom; pegas su enlace en MyGala, y los invitados lejanos ven el video en vivo en tu página', caption: 'Transmite con el servicio que prefieras, y tus invitados lo ven en la página que ya conocen.' },
          { type: 'p', text: 'Transmitir una boda en vivo no necesita un equipo de producción. La mayoría de las parejas transmite la ceremonia desde un teléfono o una cámara, y un amigo se encarga de vigilarla. Lo más importante es que los invitados que están lejos sepan dónde verla y a qué hora conectarse.' },
        ],
      },
      {
        heading: 'Elige un servicio de transmisión',
        id: 'servicios',
        blocks: [
          { type: 'h3', text: 'YouTube en vivo' },
          { type: 'p', text: 'Gratis, funciona en cualquier dispositivo y tus invitados no necesitan cuenta. Configura la transmisión como **No listada** para que solo la encuentre quien tenga el enlace. **Ten en cuenta:** activar las transmisiones en un canal nuevo puede tardar hasta 24 horas, y transmitir desde la aplicación de YouTube en el teléfono requiere un canal con algunos suscriptores (50 al momento de escribir esto). Con un canal nuevo, transmite desde una laptop con cámara web, y prepáralo todo una semana antes.' },
          { type: 'h3', text: 'Zoom o Google Meet' },
          { type: 'p', text: 'Lo mejor si quieres que los invitados lejanos se vean y se escuchen, por ejemplo para saludar después de la ceremonia. Necesitan el enlace de la reunión, y algunos tendrán que instalar la aplicación. Los planes gratuitos tienen límite de tiempo, así que revisa el tuyo antes del día.' },
          { type: 'h3', text: 'Vimeo, Facebook Live o Twitch' },
          { type: 'p', text: 'También funcionan. Facebook solo sirve si el video es público, algo que la mayoría de las parejas no quiere. Vimeo es buena opción si ya tienes cuenta.' },
          { type: 'note', text: '¿No sabes cuál elegir? YouTube en vivo, como No listada. Es gratis, el video se ve directamente en tu página de boda y tus invitados pueden ver la grabación después.' },
        ],
      },
      {
        heading: 'Qué necesitas el día de la boda',
        id: 'el-dia',
        blocks: [
          {
            type: 'checklist',
            items: [
              '**Un teléfono, una cámara web o una cámara en un trípode**, apuntando a donde estarán, a la altura del pecho, en horizontal.',
              '**Buen sonido.** El micrófono del teléfono capta el salón, no tus votos. Pregunta al oficiante o al DJ si puedes tomar el sonido de su micrófono, o ponle un micrófono de solapa al oficiante.',
              '**Internet.** Prueba el wifi del lugar desde el punto exacto. Si es débil, usa un teléfono con buena señal de datos, conectado al cargador.',
              '**Un amigo a cargo.** Alguien que inicie la transmisión, lea el chat y no sea también dama de honor.',
              '**Una prueba.** Transmite cinco minutos desde el lugar unos días antes, y mírala desde otro teléfono.',
            ],
          },
        ],
      },
      {
        heading: 'Pon la transmisión en tu página de boda',
        id: 'en-tu-pagina',
        blocks: [
          { type: 'p', text: 'Tus invitados lejanos no deberían buscar un enlace entre sus correos el día de la boda. Pon la transmisión en tu página de evento, la misma donde confirmaron su asistencia. Con la sección **Transmisión en vivo** de MyGala:' },
          {
            type: 'list',
            items: [
              '**YouTube, Vimeo, Twitch y Facebook se ven en tu página.** Tus invitados le dan play sin salir de tu página de boda.',
              '**Zoom, Google Meet, Teams y otros tienen un botón «Ver en vivo»** que abre la llamada, porque esos servicios no permiten mostrar sus llamadas dentro de otras páginas.',
              '**Agrega un mensaje sobre el video,** por ejemplo «La ceremonia empieza a las 3:30 p. m., hora del centro», para que los invitados en otras zonas horarias sepan cuándo conectarse.',
              '**Pega el enlace con tiempo.** YouTube y la mayoría de los servicios te dan el enlace al programar la transmisión, así que puede estar en tu página semanas antes.',
              '**Apágala después,** o déjala para que tus invitados vean la grabación.',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Programa tu transmisión en YouTube, Zoom u otro servicio y copia su enlace.',
              'En tu panel de MyGala, elige **Transmisión en vivo** y pega el enlace.',
              'Elige **Reproductor de video en la página** o **Un botón «Ver en vivo»**, y agrega tu mensaje.',
              'Haz clic en **Guardar transmisión** y revisa cómo se ve tu página.',
            ],
          },
          { type: 'note', text: 'Recuérdaselo a tus invitados lejanos el día anterior. Menciona la transmisión y la hora de inicio en la nota de tu correo de recordatorio, con el enlace a tu página.' },
          { type: 'try', text: 'Crea tu página de boda gratis y agrega tu transmisión', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'costo',
        blocks: [
          { type: 'p', text: 'Transmitir en YouTube es gratis. En MyGala, la sección de transmisión en vivo cuesta **$5.99 CAD por separado**, o viene incluida en [MyGala Live Party](/es/live-party) ($49.99 CAD) con los recordatorios por correo, la presentación de fotos, Find Your Table y todas las demás funciones de pago. Los dos son un solo pago para una página de evento, por 12 meses.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cuál es la forma más fácil de transmitir una boda en vivo?', a: 'Usa YouTube en vivo con la transmisión como No listada, desde una cámara o una laptop en un trípode. Pon el enlace en tu página de boda para que tus invitados lejanos sepan dónde verla.' },
      { q: '¿Puedo transmitir mi boda por Zoom?', a: 'Sí. Zoom es buena opción si quieres que los invitados lejanos se vean y se escuchen. En MyGala, un enlace de Zoom aparece como un botón «Ver en vivo» que abre la reunión.' },
      { q: '¿MyGala transmite el video?', a: 'No. Transmites con YouTube, Zoom, Vimeo, Facebook u otro servicio, y MyGala muestra esa transmisión en tu página de evento.' },
      { q: '¿Cómo mantengo privada la transmisión de mi boda?', a: 'Configura la transmisión de YouTube como No listada para que no aparezca en búsquedas, y comparte el enlace solo en tu página de boda. Para más privacidad, ponle contraseña a tu página.' },
      { q: '¿Los invitados pueden ver la transmisión después?', a: 'Con YouTube y Vimeo, la grabación queda en el mismo enlace al terminar, así que sigue en tu página hasta que apagues la sección.' },
      { q: '¿Cuánto cuesta la sección de transmisión en vivo?', a: 'Cuesta $5.99 CAD por separado, o viene incluida en MyGala Live Party ($49.99 CAD). Los dos son un solo pago para una página de evento, por 12 meses.' },
    ],
    related: ['livestream', 'event-reminder-emails', 'password-protection', 'live-photo-slideshow'],
    cta: { title: 'Que todos estén en tu ceremonia', text: 'Crea tu página de boda gratis y agrega tu transmisión en un minuto.' },
  },
  {
    slug: 'contrasena-para-pagina-de-boda',
    en: 'wedding-website-password',
    seo: {
      title: '¿Tu página de boda debería tener contraseña?',
      description: 'Qué protege una contraseña en tu página de boda y qué no, cuándo vale la pena y cómo entran tus invitados sin complicaciones.',
      keywords: ['contraseña página de boda', 'página de boda privada', 'página web de boda con contraseña', 'privacidad página de boda', 'ocultar página de boda de Google'],
    },
    eyebrow: 'Privacidad',
    title: '¿Tu página de boda debería tener contraseña?',
    lead: 'Tu página de boda tiene sus nombres, la fecha, el lugar y quizás su ciudad. La mayoría de las parejas comparte el enlace sin contraseña y no pasa nada. Para algunas, una contraseña vale el paso extra. Te contamos qué protege, qué no, y cómo hacer que sea fácil para tus invitados.',
    summary: 'Qué protege una contraseña en tu página de boda, qué no, y cómo entran tus invitados.',
    cardImage: '/images/blog/wedding-website-password-es.jpg',
    cardAlt: 'La contraseña impresa en la invitación, una pantalla de página privada en un teléfono y la página de boda abriéndose',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/wedding-website-password-es.svg', alt: 'La contraseña está impresa en la invitación junto al enlace; los invitados la escriben una vez en una pantalla de página privada, y se abre la página de boda', caption: 'Imprime la contraseña junto al enlace, y tus invitados la escriben una sola vez.' },
        ],
      },
      {
        heading: 'Sin contraseña, ¿quién puede ver tu página?',
        id: 'sin-contrasena',
        blocks: [
          { type: 'p', text: 'Cualquiera que tenga el enlace. En MyGala, una página nueva no aparece en los buscadores a menos que tú lo elijas, así que es raro que un desconocido llegue a ella. Pero un enlace viaja: se reenvía, se pega en un chat de grupo o un invitado lo comparte en redes, y la vista previa muestra sus nombres y su foto.' },
        ],
      },
      {
        heading: 'Cuándo vale la pena una contraseña',
        id: 'cuando',
        blocks: [
          {
            type: 'list',
            items: [
              '**Tu boda es en una casa particular,** o tu página muestra tu dirección.',
              '**Son figuras públicas,** o uno de ustedes trabaja de cara al público y prefiere separar su vida personal.',
              '**Su lista de invitados es pequeña** y no quieren que gente no invitada vea los detalles.',
              '**Tu página tiene fotos familiares o de niños** que prefieres mostrar solo a quienes los conocen.',
              '**Ya les pasó que un enlace se compartió de más,** por ejemplo en un cumpleaños o un evento anterior.',
            ],
          },
          { type: 'p', text: 'Si nada de esto aplica, probablemente no la necesites. Una contraseña es una cosa más que escribir, y a algunos invitados mayores les confunde.' },
        ],
      },
      {
        heading: 'Qué protege una contraseña, y qué no',
        id: 'que-protege',
        blocks: [
          { type: 'h3', text: 'Protege' },
          {
            type: 'list',
            items: [
              '**Todo lo que hay en tu página:** los detalles, el lugar, su historia y sus fotos.',
              '**Todo lo que tus invitados pueden hacer ahí:** confirmar, compartir fotos, pedir canciones, buscar su mesa y anotarse en la comida compartida. Todo necesita la contraseña.',
              '**Los resultados de búsqueda y las vistas previas.** Una página con contraseña no aparece en los buscadores, y un enlace compartido muestra una tarjeta general de «evento privado» en lugar de sus nombres y su foto.',
            ],
          },
          { type: 'h3', text: 'No protege' },
          {
            type: 'list',
            items: [
              '**Lo que tus invitados compartan.** Un invitado puede reenviar el enlace con la contraseña, o tomar una captura de pantalla. Una contraseña deja fuera a los desconocidos, no a un invitado decidido.',
              '**Lo que publiques en otro lado.** Si el lugar y la fecha están en tus redes, la contraseña no los oculta.',
              '**Tus invitaciones.** Una invitación que envías por correo o mensaje muestra la tarjeta con la fecha y el lugar, igual que una de papel.',
            ],
          },
          { type: 'note', text: 'Piensa en la contraseña como el cerrojo de la puerta, no como una caja fuerte. Evita que entre quien no debe, que es todo lo que la mayoría de las parejas necesita.' },
        ],
      },
      {
        heading: 'Cómo entran tus invitados',
        id: 'como-entran',
        blocks: [
          {
            type: 'list',
            items: [
              '**Pon la contraseña junto al enlace.** Cuando envías tus invitaciones desde MyGala, la contraseña se incluye por ti, así que tus invitados tienen las dos cosas juntas.',
              '**La escriben una vez.** La página queda abierta en ese teléfono o computadora durante 30 días.',
              '**Sin cuentas ni correos.** Tus invitados solo escriben la contraseña.',
              '**Cambiarla cierra la sesión de todos.** Si se compartió de más, elige una nueva, y todos necesitarán la nueva la próxima vez.',
            ],
          },
          { type: 'p', text: 'Elige algo fácil de escribir y de decir en voz alta: una palabra que signifique algo para ustedes, como **lila** o **maple2027**. Evita caracteres que se parecen, como **0** y **O**.' },
          {
            type: 'checklist',
            items: [
              'En tu panel de MyGala, elige **Contraseña**.',
              'Escribe una contraseña (de al menos 4 caracteres) y activa la protección.',
              'Envía tus invitaciones. La contraseña va junto a tu enlace.',
            ],
          },
          { type: 'try', text: 'Crea tu página de boda gratis', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'costo',
        blocks: [
          { type: 'p', text: 'En MyGala, la página con contraseña cuesta **$9.99 CAD por separado**, o viene incluida en [MyGala Live Party](/es/live-party) ($49.99 CAD) con todas las demás funciones de pago. Los dos son un solo pago para una página de evento, por 12 meses. También funciona con tu propio dominio.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Mi página de boda debería tener contraseña?', a: 'Solo si la necesitas: por ejemplo, si la boda es en una casa particular, tu página muestra tu dirección o quieres que los detalles los vean solo los invitados. Si no, una página que no aparece en los buscadores es suficientemente privada para la mayoría.' },
      { q: '¿Pueden encontrar mi página de boda en Google?', a: 'En MyGala, no, a menos que elijas mostrarla en los buscadores. Una página con contraseña nunca aparece en ellos.' },
      { q: '¿Mis invitados tienen que crear una cuenta?', a: 'No. Solo escriben la contraseña que compartiste. Sin registro y sin correo.' },
      { q: '¿Tienen que escribir la contraseña cada vez?', a: 'No. Una vez que la escriben, la página queda abierta en ese dispositivo durante 30 días, a menos que cambies la contraseña.' },
      { q: '¿Cómo les doy la contraseña a mis invitados?', a: 'Ponla junto a tu enlace en tus invitaciones. Las invitaciones enviadas desde MyGala la incluyen por ti.' },
      { q: '¿Cuánto cuesta la página con contraseña?', a: 'En MyGala cuesta $9.99 CAD por separado, o viene incluida en MyGala Live Party ($49.99 CAD). Los dos son un solo pago para una página de evento, por 12 meses.' },
    ],
    related: ['password-protection', 'custom-domain', 'invitations', 'livestream'],
    cta: { title: 'Comparte tu boda solo con tus invitados', text: 'Crea tu página de boda gratis, y ponle contraseña cuando quieras.' },
  },
  {
    slug: 'recordatorios-de-boda-por-correo',
    en: 'wedding-reminder-emails',
    seo: {
      title: 'Recordatorios de boda por correo: qué enviar y cuándo',
      description: 'Un calendario sencillo para los correos de tu boda: reserva la fecha, invitaciones, recordatorios de confirmación, avisos una semana y un día antes, y agradecimientos.',
      keywords: ['recordatorio de boda por correo', 'cuándo enviar recordatorios de boda', 'calendario de invitaciones de boda', 'recordar confirmar asistencia', 'cuándo enviar invitaciones de boda', 'recordatorio un día antes de la boda'],
    },
    eyebrow: 'Invitados',
    title: 'Recordatorios de boda por correo: qué enviar y cuándo',
    lead: 'Entre el reserva la fecha y la tarjeta de agradecimiento, tus invitados reciben noticias tuyas cinco o seis veces. Si envías muy poco, se les olvida confirmar o llegan a la hora equivocada. Si envías demasiado, dejan de leer. Aquí tienes un calendario sencillo, qué poner en cada mensaje y cuáles pueden salir solos.',
    summary: 'Un calendario de correos de boda, del reserva la fecha al agradecimiento, y qué escribir en cada uno.',
    cardImage: '/images/blog/wedding-email-timeline-es.jpg',
    cardAlt: 'Un calendario: reserva la fecha, invitación, fecha límite, insistir, recordatorios una semana y un día antes, y agradecimiento',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/wedding-email-timeline-es.svg', alt: 'Reserva la fecha de 6 a 8 meses antes, invitación de 6 a 8 semanas antes, fecha límite de 3 a 4 semanas antes, un mensaje a quienes no han respondido, recordatorios una semana y un día antes, y un agradecimiento en los 3 meses después de la boda', caption: 'Todo el calendario de un vistazo. Para una boda de destino, súmale unas semanas a cada paso.' },
        ],
      },
      {
        heading: 'El calendario',
        id: 'calendario',
        blocks: [
          { type: 'h3', text: '1. Reserva la fecha: de 6 a 8 meses antes' },
          { type: 'p', text: 'Solo lo esencial: sus nombres, la fecha, la ciudad y «invitación a continuación». Para una boda de destino o un fin de semana largo, envíalo de 8 a 12 meses antes para que puedan reservar el viaje.' },
          { type: 'h3', text: '2. Invitación: de 6 a 8 semanas antes' },
          { type: 'p', text: 'Todos los detalles y cómo confirmar, con tu fecha límite. Tres meses antes para una boda de destino.' },
          { type: 'h3', text: '3. Fecha límite para confirmar: de 3 a 4 semanas antes' },
          { type: 'p', text: 'Con tiempo para darle el número final al banquete y terminar el plano de mesas. ¿No sabes qué fecha poner? Prueba la [calculadora de fecha límite de confirmación](/es/blog/calculadora-fecha-limite-confirmacion), gratis.' },
          { type: 'h3', text: '4. Un mensaje para quienes no han respondido' },
          { type: 'p', text: 'Unos días antes de la fecha límite, una nota corta y amable solo para los invitados que no han respondido. Que sea ligera: «Nos encantaría saber si puedes venir. Por favor responde antes del viernes».' },
          { type: 'h3', text: '5. Recordatorio: 1 semana antes' },
          { type: 'p', text: 'Lo práctico que tus invitados necesitan ahora: la hora de inicio, la dirección, el estacionamiento, el código de vestimenta, el plan si llueve y el enlace de la transmisión para quien la vea desde casa.' },
          { type: 'h3', text: '6. Recordatorio: 1 día antes' },
          { type: 'p', text: 'Corto y cálido: la hora, la dirección y «nos vemos mañana». Es el que la mayoría de los invitados abre de verdad el día.' },
          { type: 'h3', text: '7. Agradecimiento: en los 3 meses después' },
          { type: 'p', text: 'Agradece a tus invitados por venir y por su regalo. Agrega un enlace a las fotos que compartieron, para que revivan el día.' },
        ],
      },
      {
        heading: 'Qué escribir en un recordatorio',
        id: 'que-escribir',
        blocks: [
          { type: 'p', text: 'Tus invitados leen por encima. Pon primero la línea más útil, y lo demás, corto.' },
          {
            type: 'list',
            items: [
              '**Cuándo:** «La ceremonia empieza a las 3:00 p. m. en punto. Por favor lleguen a las 2:30».',
              '**Dónde:** el nombre del lugar y la dirección, y por qué entrada si no es obvio.',
              '**Cómo llegar:** estacionamiento, transporte o la estación de metro más cercana.',
              '**Qué llevar o ponerse:** «La ceremonia es al aire libre, sobre pasto: tacón ancho y un abrigo ligero».',
              '**Un enlace** a tu página de boda para todo lo demás.',
            ],
          },
          { type: 'note', text: 'No repitas toda la invitación. Un recordatorio de cinco líneas se lee; uno de cincuenta, no.' },
        ],
      },
      {
        heading: 'Cómo enviarlos con MyGala',
        id: 'con-mygala',
        blocks: [
          { type: 'h3', text: 'Reserva la fecha, invitaciones y agradecimientos' },
          { type: 'p', text: 'Diséñalos en **Invitar**: elige reserva la fecha, invitación o tarjeta de agradecimiento, cambia el texto y envíalo por correo, mensaje de texto o WhatsApp. Puedes enviar ahora o programar el envío. Para insistir a quienes no han respondido, filtra por **Sin respuesta** y vuelve a enviarles el correo. Todo esto es gratis.' },
          { type: 'h3', text: 'Recordatorios antes del evento' },
          { type: 'p', text: 'Con los recordatorios por correo, eliges cuándo salen (1 mes, 3 semanas, 2 semanas, 1 semana, 3 días o 1 día antes), escribes una nota, y MyGala envía cada uno el día correcto:' },
          {
            type: 'list',
            items: [
              '**Solo a los invitados que dijeron que sí** y pidieron recibir novedades. Quienes no van, no los reciben.',
              '**Cada correo lleva la fecha, la hora y el lugar,** tu nota y un botón a tu página.',
              '**En el idioma de tu página:** español, inglés o francés.',
              '**Si cambias la fecha,** los recordatorios que faltan se mueven con ella.',
              '**Cada recordatorio tiene un enlace para darse de baja con un clic.**',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Recibe las confirmaciones en tu página de MyGala. Los invitados que dejan marcado **Quisiera recibir actualizaciones del evento por correo** entran a tu lista de recordatorios.',
              'Elige **Recordatorios** en tu panel y marca cuándo deben salir.',
              'Escribe tu nota (estacionamiento, vestimenta, hora de la transmisión) y revisa la vista previa.',
              'Guarda. Cada recordatorio sale solo.',
            ],
          },
          { type: 'try', text: 'Crea tu página de boda gratis y envía tus invitaciones', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'costo',
        blocks: [
          { type: 'p', text: 'Enviar reserva la fecha, invitaciones y agradecimientos es gratis en MyGala. Los recordatorios automáticos cuestan **$9.99 CAD por separado**, o vienen incluidos en [MyGala Live Party](/es/live-party) ($49.99 CAD) con todas las demás funciones de pago. Los dos son un solo pago para una página de evento, por 12 meses.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cuándo debo enviar un recordatorio de boda?', a: 'Una semana antes y un día antes funcionan mejor. El de una semana cubre el viaje, el estacionamiento y la vestimenta; el del día anterior es un «nos vemos mañana» corto con la hora y la dirección.' },
      { q: '¿Cómo recuerdo a mis invitados que confirmen sin ser descortés?', a: 'Envía una nota corta y amable unos días antes de tu fecha límite, solo a quienes no han respondido. En MyGala, filtra tus invitados por «Sin respuesta» y vuelve a enviarles el correo.' },
      { q: '¿Cuándo se envían las invitaciones de boda?', a: 'De seis a ocho semanas antes de la boda, con el reserva la fecha de seis a ocho meses antes. Para una boda de destino, súmale unos meses a cada uno.' },
      { q: '¿Quién recibe los recordatorios automáticos de MyGala?', a: 'Los invitados que confirmaron que sí con un correo y dejaron marcada la casilla para recibir actualizaciones. Quienes no van, no los reciben.' },
      { q: '¿Los recordatorios pueden ir en español?', a: 'Sí. Se envían en el idioma de tu página: español, inglés o francés.' },
      { q: '¿Cuánto cuestan los recordatorios por correo?', a: 'Las invitaciones, el reserva la fecha y los agradecimientos son gratis. Los recordatorios automáticos cuestan $9.99 CAD por separado, o vienen incluidos en MyGala Live Party ($49.99 CAD), un solo pago por 12 meses.' },
    ],
    related: ['event-reminder-emails', 'invitations', 'rsvp-timeline-reminders', 'livestream'],
    cta: { title: 'Que los recordatorios salgan solos', text: 'Crea tu página de boda gratis, recibe las confirmaciones y envía cada mensaje desde un solo lugar.' },
  },
  {
    slug: 'dominio-propio-para-pagina-de-boda',
    en: 'wedding-website-custom-domain',
    seo: {
      title: 'Cómo usar tu propio dominio para tu página de boda',
      description: 'Cómo darle a tu página de boda su propia dirección, como anayleo.com: elegir el nombre, comprarlo, los dos registros DNS que debes agregar y cuánto cuesta.',
      keywords: ['dominio propio página de boda', 'dominio para boda', 'cómo conectar un dominio a mi página de boda', 'ideas de dominio para boda', 'comprar dominio para boda'],
    },
    eyebrow: 'Tu dirección',
    title: 'Cómo usar tu propio dominio para tu página de boda',
    lead: 'Una página de boda en anayleo.com es más fácil de recordar, más fácil de decir en voz alta y se ve preciosa en una invitación de papel. Configurarla toma unos quince minutos y cuesta menos que una caja de sobres. Te contamos cómo elegir un buen nombre, comprarlo y conectarlo.',
    summary: 'Elige un nombre de dominio, cómpralo, agrega dos registros DNS, y tu página de boda tiene su propia dirección.',
    cardImage: '/images/blog/custom-domain-how-it-works-es.jpg',
    cardAlt: 'Compra un dominio como anayleo.com, agrega dos registros DNS y la página de boda se abre en esa dirección',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/custom-domain-how-it-works-es.svg', alt: 'Compra un dominio como anayleo.com en cualquier registrador, agrega un registro A y un registro CNAME desde tu panel, y tus invitados ven tu página de boda en tu propia dirección con HTTPS', caption: 'Tres pasos, y la mayor parte de la espera la hace internet.' },
        ],
      },
      {
        heading: '¿Necesitas tu propio dominio?',
        id: 'lo-necesitas',
        blocks: [
          { type: 'p', text: 'No. Tu página de MyGala ya tiene un enlace como **mygala.ca/ana-y-leo**, y funciona perfecto. Un dominio propio es un buen extra cuando:' },
          {
            type: 'list',
            items: [
              '**Vas a imprimir invitaciones,** y tus invitados escribirán la dirección en lugar de tocar un enlace.',
              '**Tus invitados la van a escuchar** en un brindis o una llamada, y tienen que recordarla.',
              '**Quieres que se sienta tuya,** con sus nombres y nada más.',
            ],
          },
        ],
      },
      {
        heading: 'Cómo elegir un buen nombre',
        id: 'elegir',
        blocks: [
          {
            type: 'list',
            items: [
              '**Sus nombres:** anayleo.com, ana-leo.com, o leoyana.com si el otro está ocupado.',
              '**Su apellido de casados:** losgarcia.com o bodagarcia.com.',
              '**Agrega el año** si sus nombres están ocupados: anayleo2027.com.',
              '**Evita** los guiones si puedes, y las palabras con acentos o la ñ, porque son difíciles de escribir en una dirección.',
              '**.com es lo más fácil de recordar.** .ca, .mx, .love o .wedding también funcionan, pero tus invitados pueden escribir .com por costumbre.',
            ],
          },
          { type: 'note', text: 'Lee el nombre en voz alta a un amigo y pídele que lo escriba. Si lo escribe bien a la primera, es un buen nombre.' },
        ],
      },
      {
        heading: 'Compra el dominio',
        id: 'comprar',
        blocks: [
          { type: 'p', text: 'Cómpralo en cualquier registrador de dominios, como Namecheap, GoDaddy, Cloudflare o uno de tu país. La mayoría de los nombres cuesta entre **$10 y $20 al año**. El dominio es tuyo, no de MyGala, y puedes conservarlo mientras lo renueves, por ejemplo para compartir fotos después de la boda.' },
          { type: 'p', text: 'Sáltate los extras que el registrador te ofrece al pagar (correo, creadores de páginas, paquetes de SEO). Solo necesitas el dominio.' },
        ],
      },
      {
        heading: 'Conéctalo a tu página de boda',
        id: 'conectar',
        blocks: [
          { type: 'p', text: 'Conectar un dominio es decirle dónde vive tu página. Se hace con dos **registros DNS**, unas líneas de configuración en tu registrador. MyGala te muestra exactamente qué escribir.' },
          {
            type: 'checklist',
            items: [
              'En tu panel de MyGala, elige **Dominio** y escribe tu dominio.',
              'En tu registrador, abre la **configuración DNS** de tu dominio.',
              'Agrega un **registro A** para **@** con la dirección IP que muestra MyGala.',
              'Agrega un **registro CNAME** para **www** con la dirección que muestra MyGala.',
              'Espera a que diga **Activo** en tu panel. La mayoría de los dominios está listo en menos de una hora, pero puede tardar hasta 48 horas.',
            ],
          },
          { type: 'p', text: 'Cuando está activo, tu página se abre en tu dominio con HTTPS (el candado en la barra de direcciones), sin costo extra. Tus enlaces para compartir, las vistas previas y los códigos QR de las mesas pasan a tu dominio, y tu enlace de mygala.ca sigue funcionando.' },
          { type: 'note', text: 'Si tu registrador ya tiene registros para @ o www (a menudo una página «estacionada»), bórralos primero, o tu dominio seguirá mostrando la página del registrador.' },
          { type: 'try', text: 'Crea tu página de boda gratis', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'costo',
        blocks: [
          { type: 'p', text: 'El dominio cuesta entre $10 y $20 al año en tu registrador. En MyGala, conectarlo cuesta **$9.99 CAD por separado**, o viene incluido en [MyGala Live Party](/es/live-party) ($49.99 CAD) con todas las demás funciones de pago. Los dos son un solo pago para una página de evento, por 12 meses. Si terminan, tu página sigue en línea en su dirección de mygala.ca.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cómo consigo un dominio propio para mi página de boda?', a: 'Compra un dominio en cualquier registrador y agrega los dos registros DNS que te da tu página: un registro A para @ y un registro CNAME para www. En MyGala, tu panel te muestra los dos y te avisa cuando el dominio está activo.' },
      { q: '¿Cuánto cuesta un dominio para una página de boda?', a: 'Normalmente entre $10 y $20 al año en un registrador. Conectarlo en MyGala cuesta $9.99 CAD por separado, o viene incluido en MyGala Live Party ($49.99 CAD).' },
      { q: '¿Tengo que comprar el dominio en MyGala?', a: 'No. Cómpralo en el registrador que quieras. El dominio es tuyo.' },
      { q: '¿Cuánto tarda en funcionar mi dominio?', a: 'Normalmente de minutos a una hora después de agregar los registros DNS, pero los cambios de DNS pueden tardar hasta 48 horas.' },
      { q: '¿Incluye HTTPS?', a: 'Sí. MyGala configura un certificado SSL gratis para tu dominio cuando se verifican los registros.' },
      { q: '¿Qué pasa con mi enlace de mygala.ca?', a: 'Sigue funcionando. Los invitados que ya lo tienen pueden seguir usándolo.' },
    ],
    related: ['custom-domain', 'password-protection', 'invitations', 'event-templates'],
    cta: { title: 'Dale a tu boda su propia dirección', text: 'Crea tu página de boda gratis y conecta tu dominio en minutos.' },
  },
  {
    slug: 'como-agradecer-a-padrinos-y-patrocinadores',
    en: 'thank-sponsors-at-your-event',
    seo: {
      title: 'Cómo agradecer a padrinos y patrocinadores en tu quinceañera, boda o gala',
      description: 'Ideas para agradecer a los padrinos de tu quinceañera o boda y a los patrocinadores de tu gala o evento benéfico: antes, durante y después, también en tu página.',
      keywords: ['cómo agradecer a los padrinos', 'padrinos de quinceañera', 'agradecimiento a patrocinadores', 'padrinos de XV años', 'padrinos de boda', 'patrocinadores de gala', 'logos de patrocinadores en página de evento'],
    },
    eyebrow: 'Padrinos',
    title: 'Cómo agradecer a padrinos y patrocinadores en tu quinceañera, boda o gala',
    lead: 'Detrás de muchas grandes celebraciones hay personas que pusieron de su parte: los padrinos que regalaron el pastel o el vestido de unos XV años, los negocios locales que patrocinaron una gala, una empresa que pagó la barra en un evento benéfico. Agradecerles bien, y en público, significa mucho para ellos. Te contamos cómo hacerlo antes, durante y después de tu evento.',
    summary: 'Ideas para agradecer a padrinos y patrocinadores antes, durante y después de tu evento, también en tu página.',
    cardImage: '/images/blog/sponsors-section-es.jpg',
    cardAlt: 'Una sección de página de evento titulada Nuestros padrinos con cuatro tarjetas: una panadería, una foto de los tíos, una florería y un DJ',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/sponsors-section-es.svg', alt: 'Una sección de página de evento titulada Nuestros padrinos con cuatro tarjetas: el logo de una panadería, una foto de los tíos que regalaron el vestido, el logo de una florería y el de un DJ, cada una con unas palabras de agradecimiento', caption: 'Un logo o una foto para cada padrino, y una línea sobre lo que regaló.' },
          { type: 'p', text: 'Los padrinos y patrocinadores dan porque te quieren a ti o a tu causa. Lo que esperan a cambio es sencillo: que se les vea y sentirse apreciados. Lo bueno es que hacer las dos cosas cuesta muy poco.' },
        ],
      },
      {
        heading: '¿Quién cuenta como padrino o patrocinador?',
        id: 'quien',
        blocks: [
          {
            type: 'list',
            items: [
              '**En unos XV años:** padrinos y madrinas del vestido, el pastel, la última muñeca, la tiara, la música o el fotógrafo.',
              '**En una boda:** los padrinos de lazo, de arras, de anillos o de velación, o la familia que pagó parte del día.',
              '**En una gala o evento benéfico:** negocios que patrocinan una mesa, donan premios para la subasta o cubren el salón.',
              '**En un evento escolar o comunitario:** tiendas locales, la asociación de padres, una iglesia o un club.',
            ],
          },
        ],
      },
      {
        heading: 'Antes del evento',
        id: 'antes',
        blocks: [
          {
            type: 'list',
            items: [
              '**Ponlos en tu página de evento.** Tus invitados la ven muchas veces antes del día, así que tus padrinos se ven mucho más que en un programa impreso.',
              '**Di lo que regalaron.** «Panadería Sol, por el pastel» significa más que un logo solo.',
              '**Pregunta antes de publicar.** Algunos padrinos de la familia prefieren que no se les nombre. Los negocios casi siempre quieren su logo, así que pídeles una buena copia.',
            ],
          },
        ],
      },
      {
        heading: 'Durante el evento',
        id: 'durante',
        blocks: [
          {
            type: 'list',
            items: [
              '**Un agradecimiento en los discursos.** Nombra a cada padrino, o a cada grupo, en voz alta. En unos XV años, a los padrinos se les suele llamar durante la misa o la presentación.',
              '**Letreros donde está su regalo.** Una tarjetita junto al pastel o las flores: «El pastel, con cariño de Panadería Sol».',
              '**Una pantalla con sus logos.** Si hay una pantalla en el salón, muestra los logos de tus patrocinadores entre los discursos.',
              '**Un lugar de honor** para los padrinos de la familia.',
            ],
          },
        ],
      },
      {
        heading: 'Después del evento',
        id: 'despues',
        blocks: [
          {
            type: 'list',
            items: [
              '**Una tarjeta de agradecimiento personal** en unas semanas, idealmente con una foto de su regalo en la fiesta.',
              '**Déjalos en tu página** un tiempo después, para que los invitados que vuelvan a ver las fotos también los vean.',
              '**Etiquétalos** cuando compartas fotos, si son un negocio y les gusta la idea.',
            ],
          },
          { type: 'note', text: 'Para un patrocinador que es un negocio, la mejor manera de agradecer es una nota corta con el número de invitados y una foto de su logo en el evento. Le ayuda a justificar patrocinarte otra vez el próximo año.' },
        ],
      },
      {
        heading: 'Agrega una sección de padrinos a tu página',
        id: 'en-tu-pagina',
        blocks: [
          { type: 'p', text: 'La sección **Patrocinadores** de MyGala muestra a cada padrino en su propia tarjeta, en la misma página donde tus invitados confirman:' },
          {
            type: 'list',
            items: [
              '**Un logo o una foto** para cada uno, con una descripción corta de hasta 280 caracteres.',
              '**Los logos con fondo transparente** pueden ir sobre un color que elijas; las fotos pueden llenar todo el espacio.',
              '**Hasta 30 padrinos,** en el orden que quieras.',
              '**Tu propio título,** como «Nuestros padrinos» o «Gracias a nuestros patrocinadores», y tu página en español.',
            ],
          },
          {
            type: 'checklist',
            items: [
              'En tu panel de MyGala, elige **Patrocinadores** y haz clic en **Añadir un patrocinador**.',
              'Sube su logo o una foto, y escribe lo que regaló.',
              'Ordénalos con las flechas y activa la sección.',
              'Abre tu página para revisarla, y cambia el título de la sección en el editor si quieres.',
            ],
          },
          { type: 'p', text: '¿Organizas unos XV años? Mira todo lo que puedes poner en tu [página para quinceañera](/es/pagina-para-quinceanera).' },
          { type: 'try', text: 'Crea gratis la página de tu celebración', occasion: 'celebration' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'costo',
        blocks: [
          { type: 'p', text: 'Crear tu página de evento es gratis. La sección de patrocinadores cuesta **$5.99 CAD por separado**, o viene incluida en [MyGala Live Party](/es/live-party) ($49.99 CAD) con la presentación de fotos, las peticiones de canciones y todas las demás funciones de pago. Los dos son un solo pago para una página de evento, por 12 meses.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cómo se agradece a los padrinos en una quinceañera?', a: 'Nómbralos en tu página antes del día, llámalos durante la misa o la presentación, pon letreros junto a lo que regalaron y envíales una tarjeta de agradecimiento después, idealmente con una foto.' },
      { q: '¿Qué hacen los padrinos en unos XV años?', a: 'Los padrinos y madrinas son familiares y amigos que regalan o pagan una parte de la celebración, como el vestido, el pastel, la tiara, la última muñeca o la música. Se les suele agradecer por su nombre durante la fiesta.' },
      { q: '¿Debo preguntar antes de poner a un padrino en la página?', a: 'Sí. Los negocios casi siempre quieren su logo, así que pídeles una buena copia. Algunos padrinos de la familia prefieren que no se les nombre en público.' },
      { q: '¿Cuántos padrinos puedo agregar en MyGala?', a: 'Hasta 30, cada uno con un logo o una foto y una descripción corta.' },
      { q: '¿La sección puede estar en español?', a: 'Sí. Tu página puede estar en español, inglés o francés, y puedes darle a la sección tu propio título, como «Nuestros padrinos».' },
      { q: '¿Cuánto cuesta la sección de patrocinadores?', a: 'Cuesta $5.99 CAD por separado, o viene incluida en MyGala Live Party ($49.99 CAD). Los dos son un solo pago para una página de evento, por 12 meses.' },
    ],
    related: ['live-photo-slideshow', 'custom-sections', 'invitations', 'event-page-translations'],
    cta: { title: 'Dales a tus padrinos el agradecimiento que merecen', text: 'Crea tu página de evento gratis y agrega a tus padrinos en unos minutos.' },
  },
  {
    slug: 'plano-de-mesas-con-codigo-qr',
    en: 'qr-code-seating-chart',
    seo: {
      title: 'Plano de mesas con código QR: cómo encuentran su mesa tus invitados',
      description: 'Cómo funciona un plano de mesas con código QR en una boda o una gala, cómo se compara con las tarjetas y el plano impreso, y cómo prepararlo en minutos.',
      keywords: ['plano de mesas con código QR', 'cómo encuentran su mesa los invitados', 'plano de mesas digital', 'alternativa al plano de mesas impreso', 'mesas boda código QR', 'acomodo de mesas boda'],
    },
    eyebrow: 'Mesas',
    title: 'Plano de mesas con código QR: así encuentran su mesa tus invitados',
    lead: 'Un plano de mesas tiene un solo trabajo: llevar a cada invitado a la mesa correcta, rápido. Un plano con código QR lo hace con un letrero pequeño en la entrada: tus invitados lo escanean, escriben su nombre y ven su mesa en su propio teléfono. Te contamos cómo funciona, cómo se compara con las tarjetas y el plano impreso, y cómo prepararlo.',
    summary: 'Cómo funciona un plano de mesas con código QR, por qué es mejor que un plano impreso y cómo prepararlo en minutos.',
    cardImage: '/images/blog/find-your-table-how-it-works-es.jpg',
    cardAlt: 'Un invitado escanea un letrero con código QR, escribe su nombre en el teléfono y ve su mesa, la Mesa 4',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/find-your-table-how-it-works-es.svg', alt: 'Tres pasos: un invitado escanea el letrero con código QR en la entrada, escribe su nombre en el teléfono y ve su mesa, la Mesa 4', caption: 'Escanear, escribir un nombre, ver la mesa. Eso es todo para tus invitados.' },
          { type: 'p', text: 'En la mayoría de las recepciones, el plano de mesas es un gran letrero impreso en un caballete junto a la puerta. Se ve precioso, pero conforme llegan los invitados, todos se amontonan frente a él buscando su nombre. Y si alguien cancela o dos mesas cambian la noche anterior, el letrero ya está impreso.' },
        ],
      },
      {
        heading: 'Tres formas de decirles a tus invitados dónde sentarse',
        id: 'opciones',
        blocks: [
          { type: 'h3', text: 'Un plano de mesas impreso' },
          { type: 'p', text: 'Un letrero grande con cada mesa y sus invitados. **Lo bueno:** es un bonito elemento de decoración y se imprime una sola vez. **Lo no tan bueno:** los invitados se amontonan, los nombres cuestan encontrarse en una lista larga, y cualquier cambio significa reimprimir o corregir a mano.' },
          { type: 'h3', text: 'Tarjetas con el nombre de cada invitado' },
          { type: 'p', text: 'Una tarjetita por invitado con su nombre y su mesa, acomodadas en orden alfabético. **Lo bueno:** cada invitado toma la suya. **Lo no tan bueno:** hay que imprimir, ordenar y acomodar una tarjeta por persona, y si falta una o está fuera de lugar, se detiene la fila.' },
          { type: 'h3', text: 'Un plano de mesas con código QR' },
          { type: 'p', text: 'Un letrero pequeño con un código QR. Tus invitados lo escanean con la cámara de su teléfono, escriben su nombre y ven su mesa. **Lo bueno:** nadie se amontona, no hay que reimprimir nada y cada cambio aparece al instante. **Lo no tan bueno:** se necesita un teléfono, así que deja una copia de la lista con tu coordinadora para quien no traiga uno.' },
          { type: 'image', src: '/images/blog/printed-vs-qr-seating-chart-es.svg', alt: 'A la izquierda, los invitados se amontonan frente a un plano de mesas impreso con una nota de reimprimir. A la derecha, un letrero pequeño con QR, y cada invitado busca su mesa en su propio teléfono', caption: 'El mismo trabajo, una fila muy distinta en la puerta.' },
        ],
      },
      {
        heading: 'Por qué cada vez más parejas eligen un plano con QR',
        id: 'ventajas',
        blocks: [
          {
            type: 'list',
            items: [
              '**Nadie se amontona en la entrada.** Todos buscan su mesa al mismo tiempo, cada quien en su teléfono, y la fila avanza.',
              '**Cambios hasta el último minuto.** Mueve a un invitado la mañana de la boda y el letrero ya muestra la mesa nueva. No hay nada que reimprimir.',
              '**Privado.** Cada invitado solo ve los nombres que coinciden con lo que escribe, nunca el plano completo.',
              '**Fácil de leer.** La mesa aparece en letras grandes en el teléfono de cada quien, algo que agradece quien batalla con la letra pequeña de un letrero.',
              '**Tolerante.** Los acentos y las mayúsculas no importan, y basta con parte del nombre: “ana m” encuentra a Ana Martínez.',
              '**Menos que imprimir.** Un letrero pequeño (o cuatro tarjetas para mesa) reemplaza un plano enorme o un montón de tarjetas.',
            ],
          },
          { type: 'note', text: '¿Te encanta cómo se ve un plano de mesas? Pon uno decorativo solo con los nombres de las mesas, y deja que el código QR haga la búsqueda.' },
        ],
      },
      {
        heading: 'Cómo preparar tu plano de mesas con QR en MyGala',
        id: 'como',
        blocks: [
          { type: 'p', text: '[Find Your Table](/es/funciones#mesas) de MyGala usa la lista de invitados de tu página, así que tus invitados buscan los mismos nombres que invitaste.' },
          {
            type: 'checklist',
            items: [
              'Agrega a tus invitados en **Invitados y confirmaciones**: importa una hoja de cálculo o tus contactos, o agrégalos uno por uno.',
              'Abre **Find Your Table** y crea tus mesas: cuántos lugares, redondas o largas, y un número o un nombre como “Girasol”.',
              'Arrastra a tus invitados a sus mesas. ¿Prefieres una lista? Escribe la mesa de cada invitado, o pega tu plano directamente desde Excel o Google Sheets.',
              'Activa **Permitir que los invitados busquen su mesa** e imprime el letrero con el QR: uno grande, o cuatro tarjetas más pequeñas por hoja.',
              'Escanéalo con tu propio teléfono, busca a un par de invitados y ponlo en la entrada, en la mesa de bienvenida o en la barra.',
            ],
          },
          { type: 'screenshot', src: '/images/features/find-your-table-seating-map.webp', alt: 'El plano de mesas de Find Your Table en el panel de MyGala: los invitados sin mesa a la izquierda, y mesas redondas que se llenan al arrastrar a los invitados', caption: 'El plano de mesas: arrastra a tus invitados de “Sin mesa” a una mesa y mira cómo se llenan los lugares. (Captura en inglés; el panel también está en español.)', width: 1920, height: 911 },
          { type: 'p', text: 'Los acompañantes y los niños se sientan con quien los invitó, así que acomodas cada invitación una sola vez. Si dos invitados tienen el mismo nombre, se les pide el nombre completo. La página de búsqueda aparece en el idioma de tu evento (español, inglés o francés), y si tu página tiene contraseña, tus invitados la escriben primero.' },
          { type: 'try', text: 'Crea tu página gratis y empieza a acomodar a tus invitados', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'precio',
        blocks: [
          { type: 'p', text: 'Armar tu lista de invitados y acomodar a todos es gratis. Para que tus invitados busquen su mesa necesitas **Find Your Table, $9.99 CAD por separado**, o [MyGala Live Party](/es/live-party) ($49.99 CAD), que lo incluye junto con la presentación de fotos, las peticiones de canciones y todas las demás funciones de pago. En los dos casos es un solo pago para una página de evento, por 12 meses, sin suscripción. Si empiezas con Find Your Table y luego pasas a Live Party, lo que pagaste se descuenta.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cómo encuentran su mesa los invitados en una boda?', a: 'Por lo general con un plano impreso, con tarjetas con su nombre o con un plano de mesas con código QR. Con un plano QR, los invitados escanean un letrero en la entrada con la cámara de su teléfono, escriben su nombre y ven su mesa.' },
      { q: '¿Mis invitados necesitan una aplicación?', a: 'No con MyGala. Escanean el código con la cámara del teléfono y la página se abre en su navegador. No hay nada que instalar ni cuenta que crear.' },
      { q: '¿Los invitados pueden ver dónde se sienta todo el mundo?', a: 'No. Solo ven los nombres que coinciden con lo que escriben, con sus mesas. Si coinciden demasiados nombres, no se muestra nadie hasta que escriban el nombre completo.' },
      { q: '¿Qué pasa si cambio una mesa después de imprimir el letrero?', a: 'Nada. El letrero abre siempre el acomodo más reciente, así que puedes mover a tus invitados hasta el momento en que llegan.' },
      { q: '¿Y los invitados sin teléfono inteligente?', a: 'Deja una copia impresa de tu lista con tu coordinadora o en la mesa de bienvenida. La mayoría usará su teléfono, y los pocos que no, simplemente pueden preguntar.' },
      { q: '¿Cuánto cuesta un plano de mesas con QR en MyGala?', a: 'Find Your Table cuesta $9.99 CAD por separado, o viene incluido en MyGala Live Party ($49.99 CAD). Los dos son un solo pago para una página de evento, por 12 meses. Acomodar a tus invitados es gratis; solo la búsqueda de los invitados lo necesita.' },
    ],
    related: ['find-your-table', 'invitations', 'guest-photo-qr-code', 'live-photo-slideshow'],
    cta: { title: 'Olvídate del plano de mesas impreso', text: 'Crea tu página gratis, acomoda a tus invitados en minutos y pon un solo letrero con QR en la entrada.' },
  },
  {
    slug: 'fotos-de-invitados-en-pantalla',
    en: 'how-to-show-guest-photos-on-a-screen',
    seo: {
      title: 'Cómo mostrar las fotos de tus invitados en una pantalla en tu boda o fiesta',
      description: 'Pon en una pantalla o un proyector las fotos que toman tus invitados durante la fiesta: cómo funciona una presentación de fotos en vivo y cómo instalarla en minutos.',
      keywords: ['fotos de invitados en pantalla boda', 'presentación de fotos en vivo', 'fotos de invitados en el proyector', 'muro de fotos boda', 'compartir fotos con código QR boda', 'pantalla de fotos fiesta'],
    },
    eyebrow: 'Fotos de invitados',
    title: 'Cómo mostrar las fotos de tus invitados en una pantalla en tu evento',
    lead: 'Tus invitados toman cientos de fotos en tu evento, y la mayoría se queda en sus teléfonos. Una presentación de fotos en vivo las pone en la pantalla grande mientras la fiesta sigue: un invitado toma una foto, la comparte, y unos segundos después todo el salón la ve. Te contamos cómo funciona y cómo instalarla.',
    summary: 'Cómo funciona una presentación de fotos en vivo y cómo poner las fotos de tus invitados en una pantalla en minutos.',
    cardImage: '/images/blog/photo-slideshow-how-it-works-es.jpg',
    cardAlt: 'Un invitado comparte una foto desde su teléfono y segundos después aparece en una pantalla, marcada como recién compartida',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/photo-slideshow-how-it-works-es.svg', alt: 'Un invitado escanea la tarjeta con QR de su mesa y comparte una foto desde su teléfono. Segundos después aparece en la pantalla, marcada como recién compartida, con un mensaje de un invitado en la esquina', caption: 'Una foto de la pista de baile, en la pantalla unos segundos después.' },
          { type: 'p', text: 'Una presentación en vivo hace dos cosas a la vez: le da al salón algo que ver durante la cena y entre los discursos, y anima a tus invitados a compartir sus fotos contigo, porque quieren verlas en la pantalla. Al final de la noche tienes las fotos de todos los teléfonos del salón.' },
        ],
      },
      {
        heading: 'Tus opciones',
        id: 'opciones',
        blocks: [
          { type: 'h3', text: 'Una presentación que preparas antes' },
          { type: 'p', text: 'Fotos de ustedes dos, o de la persona festejada, armadas con anticipación. Es muy bonita, pero no puede mostrar nada del día mismo.' },
          { type: 'h3', text: 'Un álbum compartido en la tele' },
          { type: 'p', text: 'Los invitados suben fotos a un álbum compartido y alguien lo proyecta en la tele. Puede funcionar, pero los invitados necesitan la aplicación o la cuenta correcta, y las fotos nuevas no siempre aparecen hasta que alguien reinicia la presentación.' },
          { type: 'h3', text: 'Una cabina de fotos' },
          { type: 'p', text: 'Muy divertida, pero se cobra por evento, solo muestra las fotos de la cabina y necesita espacio y personal.' },
          { type: 'h3', text: 'Una presentación en vivo desde tu página' },
          { type: 'p', text: 'Tus invitados comparten desde su propio teléfono, sin aplicación, y las fotos nuevas aparecen en la pantalla en segundos. Esto es lo que hace la [presentación de fotos en vivo](/es/live-party) de MyGala.' },
        ],
      },
      {
        heading: 'Cómo funciona la presentación de MyGala',
        id: 'como-funciona',
        blocks: [
          {
            type: 'list',
            items: [
              '**Tus invitados comparten desde su teléfono.** Escanean una tarjeta con QR en las mesas (o el código QR en la esquina de la pantalla) y suben fotos desde el navegador. Sin aplicación ni cuenta.',
              '**Las fotos nuevas salen primero.** Cada foto nueva aparece marcada como **recién compartida** y luego se suma al ciclo. La presentación busca fotos nuevas cada pocos segundos.',
              '**Mensajes del muro.** Tus invitados también pueden dejar un mensaje corto, y los mensajes rotan en la esquina de la pantalla sobre las fotos.',
              '**Todas las fotos se ven bien.** Las fotos verticales de los teléfonos aparecen sobre una copia suave y difuminada de sí mismas, así que nada queda mal recortado.',
              '**Tú tienes el control.** Borra una foto desde tu panel y sale de la pantalla en segundos.',
            ],
          },
          { type: 'screenshot', src: '/images/features/live-photo-slideshow.webp', alt: 'La presentación de fotos en vivo de MyGala mostrando una foto de boda a pantalla completa, con los nombres de la pareja en la esquina y un código QR para que los invitados compartan sus fotos', caption: 'En la pantalla del salón: cada foto llena la pantalla, y el código QR invita a todos a sumar las suyas.', width: 1600, height: 900 },
        ],
      },
      {
        heading: 'Cómo instalarla en el lugar',
        id: 'instalacion',
        blocks: [
          { type: 'image', src: '/images/blog/photo-slideshow-setup-es.svg', alt: 'Abre el enlace de la presentación en una laptop conectada a la pantalla por HDMI, pulsa F para la pantalla completa y déjala correr toda la noche', caption: 'Basta con una laptop y un cable HDMI. El navegador de una smart TV también sirve.' },
          {
            type: 'checklist',
            items: [
              'Activa **Fotos de invitados** en tu página e imprime las tarjetas con QR para las mesas.',
              'Elige **Presentación de fotos** en tu panel y copia el enlace.',
              'En la laptop conectada a la pantalla o al proyector (o en el navegador de una smart TV), abre el enlace y pulsa **F** para la pantalla completa.',
              'Déjala correr. Pausa, regresa o salta con la barra espaciadora y las flechas, y elige 5, 8 o 12 segundos por foto.',
            ],
          },
          { type: 'note', text: 'Antes del día, pruébala con el wifi del lugar, conecta la laptop a la corriente y pide a tu DJ o maestro de ceremonias que mencione las tarjetas con QR una vez. Ese anuncio hace una gran diferencia.' },
          { type: 'try', text: 'Crea tu página gratis y activa Fotos de invitados', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'precio',
        blocks: [
          { type: 'p', text: 'Fotos de invitados es gratis en todas las páginas de MyGala, hasta 50 fotos. La presentación en vivo y el muro de mensajes cuestan **$9.99 CAD por separado**, o vienen incluidos en [MyGala Live Party](/es/live-party) ($49.99 CAD), que además sube el límite a 500 fotos y suma una página de recuerdos con las fotos y los mensajes de todos después del evento. Los dos son un solo pago para una página de evento, por 12 meses.' },
          { type: 'p', text: 'Puedes abrir la presentación y probarla antes de pagar. Solo tú la ves hasta que tu página tenga la presentación.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cómo muestro las fotos de mis invitados en una pantalla en mi boda?', a: 'Con una presentación de fotos en vivo. Con MyGala, tus invitados comparten fotos desde su teléfono escaneando un código QR, y tú abres el enlace de la presentación en una laptop conectada a la pantalla o en el navegador de la propia tele. Las fotos nuevas aparecen en segundos.' },
      { q: '¿Mis invitados tienen que descargar una aplicación?', a: 'No. Escanean el código QR con la cámara del teléfono y suben las fotos desde el navegador, sin aplicación y sin cuenta.' },
      { q: '¿Qué necesito en el lugar?', a: 'Una pantalla, conexión a internet, y una laptop con cable HDMI o una smart TV con navegador.' },
      { q: '¿Puedo quitar una foto durante la fiesta?', a: 'Sí. Bórrala en Fotos de invitados desde tu panel y sale de la presentación en segundos, sin reiniciarla.' },
      { q: '¿Cuántas fotos puede mostrar?', a: 'Todas las fotos de tu muro de fotos: hasta 50 en una página gratis, o hasta 500 con MyGala Live Party.' },
      { q: '¿Cuánto cuesta la presentación de fotos en vivo?', a: 'La presentación y el muro de mensajes cuestan $9.99 CAD por separado, o vienen incluidos en MyGala Live Party ($49.99 CAD). Los dos son un solo pago para una página de evento, por 12 meses.' },
    ],
    related: ['live-photo-slideshow', 'guest-photo-qr-code', 'find-your-table', 'livestream'],
    cta: { title: 'Pon las fotos de tus invitados en la pantalla grande', text: 'Crea tu página gratis, activa Fotos de invitados y muéstralas en vivo en tu fiesta.' },
  },
  {
    slug: 'peticiones-de-canciones-boda',
    en: 'wedding-song-requests',
    seo: {
      title: 'Cómo recibir peticiones de canciones de los invitados de tu boda',
      description: 'Cómo recibir peticiones de canciones de los invitados de tu boda o fiesta, dejar que voten y darle a tu DJ una lista en vivo ordenada por las más pedidas.',
      keywords: ['peticiones de canciones boda', 'canciones pedidas por los invitados', 'lista de canciones para el DJ', 'peticiones de canciones fiesta', 'playlist de boda con invitados', 'votar canciones fiesta'],
    },
    eyebrow: 'Música',
    title: 'Cómo recibir peticiones de canciones de tus invitados (y hacérselas llegar al DJ)',
    lead: 'Nada llena la pista como una canción que alguien pidió. El truco está en juntar las peticiones de una forma que tu DJ pueda usar: una sola lista, con las favoritas arriba, que se mantenga al día durante la fiesta. Te contamos cómo hacerlo, desde una pregunta gratis en tu confirmación hasta una lista en vivo que tu DJ puede seguir.',
    summary: 'Recibe peticiones de canciones de tus invitados, deja que voten y dale a tu DJ una lista en vivo ordenada por votos.',
    cardImage: '/images/blog/song-requests-how-it-works-es.jpg',
    cardAlt: 'Los invitados piden canciones en su teléfono, votan con corazones y el DJ ve una lista ordenada por votos',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/song-requests-how-it-works-es.svg', alt: 'Los invitados piden canciones en la página del evento, todos votan con corazones y el DJ ve una lista privada ordenada por votos, con un botón de Sonó', caption: 'Tus invitados piden, todos votan y tu DJ pone las favoritas.' },
          { type: 'p', text: 'Pedirles canciones a tus invitados los hace sentir parte de la noche, y le dice a tu DJ lo que de verdad le gusta a esta gente. Lo difícil es la lista: las peticiones en servilletas, en mensajes de texto o gritadas en la cabina son difíciles de seguir.' },
        ],
      },
      {
        heading: 'Formas de recibir peticiones de canciones',
        id: 'opciones',
        blocks: [
          { type: 'h3', text: 'Tarjetas en las mesas' },
          { type: 'p', text: 'Clásico y encantador, pero alguien tiene que recogerlas y llevárselas al DJ, y no hay forma de ver qué canciones quieren muchos invitados.' },
          { type: 'h3', text: 'Una pregunta en tu confirmación' },
          { type: 'p', text: 'Pregunta “¿Qué canción te saca a la pista?” cuando tus invitados confirman. En MyGala esto es **gratis**: activa la pregunta de la canción en **Invitados y confirmaciones**, y cada respuesta llega a tu lista de peticiones para pasársela a tu DJ.' },
          { type: 'h3', text: 'Una lista de peticiones en vivo en tu página' },
          { type: 'p', text: 'Tus invitados piden canciones en tu página antes y durante la fiesta, votan por las de los demás, y tu DJ sigue la lista en vivo. Esto es **Peticiones de canciones** de MyGala.' },
        ],
      },
      {
        heading: 'Cómo funcionan las peticiones de canciones',
        id: 'como-funciona',
        blocks: [
          {
            type: 'list',
            items: [
              '**Tus invitados piden.** En tu página, escriben una canción y el artista, con sugerencias mientras escriben, y agregan su nombre.',
              '**Todos votan.** Los invitados tocan un corazón en las canciones que quieren escuchar. Cada invitado tiene un voto por canción, así que las favoritas suben.',
              '**Tu DJ recibe una lista en vivo.** Mándale a tu DJ un enlace privado: muestra todas las peticiones ordenadas por votos y se actualiza cada pocos segundos, en una tableta, un teléfono o una laptop.',
              '**Las que ya sonaron bajan.** Tu DJ toca **Sonó** y la canción baja al final, así que la lista siempre muestra lo que sigue.',
              '**Tú lo ves todo.** Todas las peticiones están en tu panel, y puedes quitar cualquiera que prefieras no escuchar.',
            ],
          },
          { type: 'note', text: '¿Tienes una lista de canciones que no quieres que suenen? Dásela a tu DJ junto con el enlace. Tu DJ ve todas las peticiones y decide qué va con cada momento.' },
        ],
      },
      {
        heading: 'Cómo activarlo',
        id: 'como',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Elige **Peticiones de canciones** en tu panel y activa la sección.',
              'Comparte tu página. Tus invitados pueden pedir y votar cuando quieran antes de la fiesta, y durante ella.',
              'Copia el **enlace para el DJ** en Peticiones de canciones y mándaselo a tu DJ o a tu grupo.',
              'Esa noche, tu DJ abre el enlace y pone las favoritas.',
            ],
          },
          { type: 'try', text: 'Crea tu página gratis con una pregunta de canción en la confirmación', occasion: 'wedding' },
        ],
      },
      {
        heading: 'Cuánto cuesta',
        id: 'precio',
        blocks: [
          { type: 'p', text: 'La pregunta de la canción en tu confirmación es gratis. La sección de peticiones con votos y el enlace para el DJ cuesta **$5.99 CAD por separado**, o viene incluida en [MyGala Live Party](/es/live-party) ($49.99 CAD), junto con la presentación de fotos, Find Your Table y todas las demás funciones de pago. Los dos son un solo pago para una página de evento, por 12 meses. Con Live Party, las canciones más votadas aparecen además en tu página de recuerdos después del evento.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cómo recibo peticiones de canciones de los invitados de mi boda?', a: 'Pregunta por una canción en tu confirmación, pon tarjetas en las mesas, o usa una lista de peticiones en vivo en tu página. Con Peticiones de canciones de MyGala, tus invitados piden y votan en tu página y tu DJ sigue una lista en vivo ordenada por votos.' },
      { q: '¿Hay una forma gratis de recibir peticiones de canciones?', a: 'Sí. En MyGala, activa la pregunta de la canción en Invitados y confirmaciones: tus invitados sugieren una canción al confirmar, y ves todas las respuestas en tu panel para pasárselas a tu DJ.' },
      { q: '¿Mi DJ necesita una cuenta o una aplicación?', a: 'No. Tu DJ abre un enlace privado en cualquier navegador. Muestra todas las peticiones ordenadas por votos y se actualiza solo.' },
      { q: '¿Los invitados pueden votar más de una vez?', a: 'Cada invitado tiene un voto por canción, así que la lista refleja lo que de verdad quiere el salón.' },
      { q: '¿Puedo quitar una petición?', a: 'Sí. Borra cualquier petición en Peticiones de canciones desde tu panel.' },
      { q: '¿Cuánto cuestan las peticiones de canciones?', a: 'La pregunta de la canción en la confirmación es gratis. La sección de peticiones con votos y el enlace para el DJ cuesta $5.99 CAD por separado, o viene incluida en MyGala Live Party ($49.99 CAD). Los dos son un solo pago para una página de evento, por 12 meses.' },
    ],
    related: ['live-photo-slideshow', 'find-your-table', 'invitations', 'guest-photo-qr-code'],
    cta: { title: 'Llena tu pista de baile', text: 'Crea tu página gratis, pide a tus invitados una canción al confirmar y dale a tu DJ una lista de peticiones en vivo.' },
  },
  {
    slug: 'como-organizar-una-fiesta-de-cumpleanos-en-canada',
    en: 'how-to-plan-a-birthday-party-in-canada',
    seo: {
      title: 'Cómo organizar una fiesta de cumpleaños en Canadá (lista completa)',
      description: 'Cómo organizar una fiesta de cumpleaños en Canadá: una lista de 6 semanas, un presupuesto sencillo, fiestas de toonies, alergias y dónde comprar artículos de fiesta baratos.',
      keywords: ['cómo organizar una fiesta de cumpleaños', 'lista para fiesta de cumpleaños', 'artículos de fiesta en Canadá', 'fiesta infantil Canadá', 'fiesta de toonies', 'presupuesto fiesta de cumpleaños', 'invitaciones de cumpleaños'],
    },
    eyebrow: 'Cumpleaños',
    title: 'Cómo organizar una fiesta de cumpleaños en Canadá',
    lead: 'Una gran fiesta de cumpleaños depende sobre todo de los tiempos: reservar el lugar con anticipación, invitar en el momento justo, pedir el pastel a tiempo y comprar donde cuesta menos. Esta guía te acompaña en todo, desde seis semanas antes hasta la última vela, con consejos canadienses que casi ninguna guía menciona.',
    summary: 'Una lista de 6 semanas, un presupuesto sencillo, fiestas de toonies, alergias y dónde comprar artículos de fiesta en Canadá por menos.',
    cardImage: '/images/themes/balloons/celebration-1.jpeg',
    cardAlt: 'Niños con gorritos de fiesta alrededor de una mesa de cumpleaños con pastel y globos',
    published: '2026-12-01',
    readMinutes: 9,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Ya sea un primer cumpleaños, una pijamada, unos XV años o unos 70 con toda la familia (mira más [ideas para cumpleaños y quinceañeras](/es/cumpleanos-y-quinceaneras)), los pasos son los mismos. Empieza por arriba de la lista y ve bajando; si tienes menos tiempo, avanza más rápido por los primeros pasos en lugar de saltártelos.' },
        ],
      },
      {
        heading: 'La lista para tu fiesta de cumpleaños',
        id: 'lista',
        blocks: [
          { type: 'h3', text: '6 semanas antes' },
          { type: 'checklist', items: [
            'Define tu presupuesto y un número aproximado de invitados',
            'Elige la fecha y la hora de inicio y fin; para niños pequeños, de hora y media a dos horas es suficiente',
            'Reserva el lugar o el salón de fiestas, sobre todo para fines de semana, días festivos y los meses de invierno',
            'Elige una temática, si quieres una',
            'Reserva cualquier animador, brincolín o actividad que necesite reservación',
          ] },
          { type: 'h3', text: '3 a 4 semanas antes' },
          { type: 'checklist', items: [
            'Envía las invitaciones con una fecha de confirmación una semana antes de la fiesta; una [página de cumpleaños](/es/cumpleanos-y-quinceaneras) gratis recibe las respuestas por ti',
            'Pregunta por alergias y necesidades de alimentación en la confirmación',
            'Empieza a comprar lo que no se echa a perder: platos, vasos, decoración, recuerditos',
            'Encarga los globos de helio, si los quieres (lee el consejo del helio más abajo)',
          ] },
          { type: 'h3', text: '1 semana antes' },
          { type: 'checklist', items: [
            'Encarga el pastel (Costco pide al menos un día de anticipación; las pastelerías suelen pedir más)',
            'Da seguimiento a los invitados que no han respondido',
            'Planea la comida y haz la lista del súper para el número final de invitados',
            'Planea el horario: llegada, actividad, comida, pastel, regalos o juegos, despedida',
            'Pide a un amigo o familiar que te ayude el día de la fiesta',
          ] },
          { type: 'h3', text: 'Un día antes y el mismo día' },
          { type: 'checklist', items: [
            'Compra la comida fresca, el hielo y las bebidas',
            'Llena las bolsitas de dulces y pon la decoración la noche anterior',
            'Carga tu teléfono o cámara; lleva velas, un encendedor y un cuchillo para el pastel',
            'Pon una bolsa de basura y una de reciclaje antes de que lleguen los invitados',
            'Envía un recordatorio con la dirección, el estacionamiento y qué traer',
          ] },
          { type: 'image', src: '/images/themes/balloons/celebration-5.jpeg', alt: 'Una abuela y la familia alrededor de un niño que sopla las velas de su pastel de cumpleaños', caption: 'Los mismos pasos sirven para un primer cumpleaños o para unos 70.' },
        ],
      },
      {
        heading: 'Invitados e invitaciones',
        id: 'invitaciones',
        blocks: [
          { type: 'p', text: '**A cuántos invitar.** Para niños pequeños, una regla muy usada es la edad del niño más uno: cinco invitados para un niño de cuatro años. Así la fiesta es tranquila y el presupuesto, pequeño. Si es para todo el salón de clases, revisa si la escuela pide invitar a todos cuando las invitaciones se reparten ahí.' },
          { type: 'p', text: '**Cuándo enviar las invitaciones.** De tres a cuatro semanas antes da tiempo a las familias para organizarse, y una fecha de confirmación una semana antes de la fiesta te deja encargar el pastel y comprar la comida para el número correcto. Puedes [diseñar una invitación de cumpleaños](/design-your-party-invitation) gratis y enviarla por mensaje o correo.' },
          { type: 'p', text: '**Qué incluir.** La fecha, la hora de inicio y de fin, la dirección y el estacionamiento, qué ponerse o traer (traje de baño, ropa abrigadora para una fiesta al aire libre en invierno), si los papás deben quedarse, deseos de regalo o fiesta de toonies, y cómo confirmar.' },
          { type: 'note', text: 'Una [página de cumpleaños](/es/cumpleanos-y-quinceaneras) gratis reúne todo esto en un solo enlace que puedes mandar por mensaje o correo a los papás. Los invitados confirman desde su teléfono, te avisan de alergias y reciben un recordatorio automático antes de la fiesta.' },
          { type: 'templates', slugs: ['sprinkles', 'balloons', 'fun-party', 'alegria'] },
        ],
      },
      {
        heading: 'Un presupuesto sencillo para el cumpleaños',
        id: 'presupuesto',
        blocks: [
          { type: 'p', text: 'Empieza con un total, divídelo entre el número de invitados para tener un monto por invitado, y luego repártelo más o menos así:' },
          { type: 'list', items: [
            '**Comida, bebidas y pastel:** entre el 35 y el 40 %',
            '**Lugar o actividad:** entre el 25 y el 30 % (casi nada si la fiesta es en casa o en un parque)',
            '**Decoración y desechables:** alrededor del 15 %',
            '**Recuerditos o bolsitas de dulces:** alrededor del 10 %',
            '**Un colchón para lo que se te olvide:** alrededor del 10 %',
          ] },
          { type: 'p', text: 'Recuerda que los precios en el estante son antes de impuestos. Según tu provincia, la GST, la HST o el impuesto provincial suman entre un 5 y un 15 % en la caja, lo que se nota en una compra grande.' },
        ],
      },
      {
        heading: 'Dónde comprar artículos de fiesta en Canadá',
        id: 'compras',
        blocks: [
          { type: 'p', text: 'La mayoría ahorra más combinando tiendas: lo básico en la tienda de un dólar, las piezas temáticas en una tienda de fiestas, el pastel en un club de precios y los dulces a granel. Los precios y las ofertas cambian seguido, así que revisa los actuales antes de ir.' },
          { type: 'h3', text: 'Dollarama: lo básico más barato' },
          { type: 'p', text: 'Para platos, vasos, servilletas, manteles de plástico, globos, serpentinas, bolsas de regalo y recuerditos pequeños, Dollarama es difícil de superar: la mayoría de los artículos de fiesta cuestan entre $1.25 y $5, y una bolsa de globos de látex anda por $1.50. Compra con una o dos semanas de anticipación, porque los colores y temas populares se agotan, y compra algunos platos y vasos de más.' },
          { type: 'h3', text: 'Party City Canadá: temáticas, globos y Canadian Tire Money' },
          { type: 'p', text: 'Party City cerró sus tiendas en Estados Unidos, pero las de Canadá no: en Canadá, Party City es de Canadian Tire y sigue abierta, y muchas tiendas Canadian Tire también venden artículos de Party City. Es el lugar para temáticas de personajes con licencia, globos de números y decoraciones más grandes.' },
          { type: 'list', items: [
            '**Junta Canadian Tire Money:** muestra tu tarjeta o app de Triangle Rewards al pagar.',
            '**Fíjate en los días de bonificación de Triangle,** cuando las compras grandes te dan una tarjeta promocional o más CT Money.',
            '**Guarda tu recibo:** Party City Canadá acepta devoluciones y cambios dentro de 90 días con el recibo original, útil para los paquetes sin abrir que no usaste.',
          ] },
          { type: 'image', src: '/images/themes/balloons/celebration-4.jpeg', alt: 'Niños festejando en una mesa de fiesta bajo un techo de globos y serpentinas de colores', caption: 'Combina tiendas: lo básico en la tienda de un dólar, lo temático en la tienda de fiestas.' },
          { type: 'h3', text: 'Costco: un pastel grande por menos' },
          { type: 'p', text: 'Un pastel de Costco alcanza para mucha gente por mucho menos que en la mayoría de las pastelerías. En Canadá se encarga en persona en la panadería de la tienda, en un formulario de papel: no se puede pedir por la app ni por teléfono. Da al menos 24 horas de anticipación, más para una fiesta en sábado, y confirma el precio y la hora de entrega en tu tienda. Necesitas membresía de Costco, o que un socio lo recoja por ti.' },
          { type: 'h3', text: 'Bulk Barn: dulces para las bolsitas' },
          { type: 'p', text: 'Para las bolsitas y la mesa de dulces, compra exactamente lo que necesitas de los contenedores a granel. El programa de recipientes reutilizables de Bulk Barn te deja traer tus propios frascos o recipientes limpios: la cajera los pesa vacíos para que solo pagues lo de adentro. Las bolsas de plástico o papel no cuentan como recipientes reutilizables, y lo que sirvas en tu recipiente no se puede devolver. Si se te olvidan, venden frascos vacíos.' },
          { type: 'h3', text: 'Michaels: decoración y manualidades' },
          { type: 'p', text: 'Michaels tiene miles de artículos de fiesta y globos en decenas de temáticas, y todo para hacer tus propios banderines y centros de mesa. Consigue cupones en la app de Michaels o en sus correos en lugar de en la tienda, y lee las condiciones: normalmente es un cupón por artículo. Los socios del programa de recompensas también tienen un descuento de cumpleaños, que vale la pena si tu propio mes de cumpleaños coincide con las compras.' },
          { type: 'h3', text: 'Compra en línea con tiempo' },
          { type: 'p', text: 'Amazon.ca y Walmart.ca sirven para paquetes temáticos específicos y banderines personalizados, pero no dejes los pedidos en línea para la última semana, sobre todo en noviembre y diciembre, cuando las entregas se retrasan.' },
          { type: 'note', text: '**El consejo del helio.** La escasez mundial de helio ha subido mucho su precio desde la primavera de 2026, y algunas tiendas de globos en Canadá dejaron de inflar con helio. Si los globos de helio te importan, encárgalos con tiempo y confírmalos unos días antes. Si no, una guirnalda o un arco de globos inflados con aire es más barato, se puede armar días antes y dura mucho más que los globos de látex con helio, que suelen flotar menos de un día.' },
          { type: 'h3', text: 'Cinco formas más de gastar menos' },
          { type: 'list', items: [
            '**Compra decoración que puedas volver a usar:** un banderín de tela, un letrero de “Feliz cumpleaños” y unos manteles duran años de fiestas.',
            '**Revisa los grupos de Buy Nothing y Facebook Marketplace** para decoración, fondos y disfraces de fiestas recientes.',
            '**Renta un salón de un centro comunitario:** muchos centros recreativos municipales rentan salones por mucho menos que los lugares privados; reserva con tiempo los fines de semana de invierno.',
            '**Haz que un solo platillo sea la estrella** (pizza, tacos, una barra de helados para armar) en lugar de un menú largo.',
            '**Olvídate de las bolsitas,** o da un solo recuerdito útil: un libro, un kit de manualidades o semillas para sembrar.',
          ] },
        ],
      },
      {
        heading: 'La fiesta canadiense de toonies',
        id: 'fiesta-de-toonies',
        blocks: [
          { type: 'p', text: 'Una fiesta de toonies es una alternativa canadiense a los regalos envueltos: los invitados traen una o dos monedas de $2 (los toonies) en lugar de un regalo. A menudo un toonie va para algo que el festejado de verdad quiere, y el otro para una causa que el niño elige. Los papás gastan menos, hay menos que envolver y menos basura, y el niño aprende un poco sobre ahorrar y dar. En Estados Unidos a veces se le llama fiesta de cinco dólares.' },
          { type: 'p', text: 'Ponlo en la invitación de forma amable, por ejemplo: “¡No traigan regalos, por favor! Es una fiesta de toonies: si quieren, traigan dos toonies, uno para la bici nueva de Maya y otro para el refugio de animales del barrio.” Platícalo antes con tu hijo, porque a los más pequeños les puede hacer falta la emoción de abrir regalos.' },
          { type: 'image', src: '/images/themes/balloons/celebration-3.jpeg', alt: 'Niños con lentes de fiesta divertidos en una mesa con regalos envueltos y globos', caption: 'Una fiesta de toonies cambia los regalos envueltos por dos monedas de $2.' },
        ],
      },
      {
        heading: 'Comida, alergias y el pastel',
        id: 'comida',
        blocks: [
          { type: 'p', text: 'Muchas escuelas y guarderías canadienses piden a las familias que los refrigerios no tengan nueces, así que planéalo desde el principio. Pregunta por alergias en la confirmación, lee las etiquetas (los pasteles de panadería y los dulces a granel pueden contener nueces o hacerse cerca de ellas) y etiqueta cada platillo en la fiesta. Ten listo un postre apto para alergias para que ningún niño se quede fuera cuando salga el pastel.' },
          { type: 'p', text: 'Calcula unas dos rebanadas de pizza o una porción principal por niño pequeño, un poco más para los adolescentes, y pon agua antes que el jugo.' },
          { type: 'image', src: '/images/themes/balloons/celebration-6.jpeg', alt: 'Niños con gorritos de fiesta tomando pizza en una mesa de cumpleaños', caption: 'Un solo platillo sencillo mantiene la fiesta relajada.' },
          { type: 'try', text: 'Crea gratis una página de cumpleaños con confirmaciones y preguntas sobre alergias', occasion: 'celebration' },
        ],
      },
    ],
    faqs: [
      { q: '¿Con cuánta anticipación envío las invitaciones de cumpleaños?', a: 'De tres a cuatro semanas antes de la fiesta, con una fecha de confirmación una semana antes. Así las familias tienen tiempo de organizarse y tú un número exacto para el pastel y la comida.' },
      { q: '¿A cuántos niños invito a una fiesta de cumpleaños?', a: 'Para niños pequeños, una regla muy usada es la edad del niño más uno: cinco invitados para un niño de cuatro años. Los niños más grandes suelen pasarla bien con un grupo pequeño de amigos cercanos.' },
      { q: '¿Qué es una fiesta de toonies?', a: 'Una tradición canadiense de cumpleaños en la que los invitados traen una o dos monedas de $2 (toonies) en lugar de un regalo envuelto. A menudo una va para algo que el festejado quiere y la otra para una causa que el niño elige.' },
      { q: '¿Dónde compro artículos de fiesta baratos en Canadá?', a: 'En Dollarama lo básico como platos, vasos y globos (la mayoría cuesta entre $1.25 y $5), en Party City Canadá las temáticas y los globos de números (ganando Canadian Tire Money), en Bulk Barn los dulces para las bolsitas y en Costco un pastel grande económico.' },
      { q: '¿Con cuánta anticipación encargo un pastel de Costco en Canadá?', a: 'Al menos 24 horas antes, en persona en la panadería de la tienda y en un formulario de papel; en Canadá no se puede pedir por la app ni por teléfono. Para una fiesta en fin de semana, encárgalo unos días antes y confirma la hora de entrega.' },
      { q: '¿Party City sigue abierta en Canadá?', a: 'Sí. Las tiendas de Party City en Estados Unidos cerraron, pero las de Canadá son de Canadian Tire y no formaron parte de ese cierre. Muchas tiendas Canadian Tire también venden artículos de Party City.' },
    ],
    related: ['invitations', 'event-templates', 'rsvp-meal-choices', 'event-reminder-emails', 'guest-photo-qr-code', 'live-photo-slideshow'],
    cta: { title: 'Crea tu página de cumpleaños gratis', text: 'Elige un tema de cumpleaños, agrega la fecha, la hora y la dirección, pregunta por alergias y recibe las confirmaciones, todo en un solo enlace para mandar a cada invitado.' },
  },
  {
    slug: 'calculadora-de-presupuesto-de-boda',
    en: 'wedding-budget-calculator',
    seo: {
      title: 'Calculadora de presupuesto de boda: cómo repartir tu presupuesto',
      description: 'Calculadora de presupuesto de boda gratis: escribe tu total y tu número de invitados, elige tus prioridades y mira cuánto gastar en el lugar, la comida, las fotos, las flores y más.',
      keywords: ['calculadora de presupuesto de boda', 'presupuesto de boda', 'cómo hacer el presupuesto de una boda', 'porcentajes presupuesto boda', 'costo de boda por invitado', 'cuánto cuesta una boda'],
    },
    eyebrow: 'Presupuesto de boda',
    title: 'Calculadora de presupuesto de boda',
    lead: 'Escribe tu presupuesto total y tu número de invitados, y la calculadora lo reparte entre cada parte de tu boda como lo hacen la mayoría de las parejas. Elige hasta tres prioridades para darles más, o quita lo que no necesitas. Luego sigue leyendo para saber cómo fijar tu número, a dónde se va realmente el dinero y cómo ahorrar.',
    summary: 'Reparte tu presupuesto entre el lugar, la comida, las fotos, las flores y más, con tus prioridades, y aprende cómo fijar tu número y dónde ahorrar.',
    cardImage: '/images/guides/free-tools/wedding-budget-calculator.jpg',
    cardAlt: 'La calculadora de presupuesto de boda de MyGala mostrando un presupuesto de 30,000 dólares para 100 invitados repartido en comida y bebida, lugar, fotografía y otras categorías',
    app: {
      name: 'Calculadora de presupuesto de boda',
      description: 'Escribe el presupuesto total de tu boda y tu número de invitados, elige hasta tres prioridades y lo que quieras quitar, y obtén el monto de cada categoría, el costo por invitado y una reserva para imprevistos.',
      category: 'FinanceApplication',
    },
    published: '2026-11-07',
    readMinutes: 8,
    sections: [
      {
        heading: 'Calculadora de presupuesto de boda',
        blocks: [
          { type: 'tool', tool: 'budget' },
          { type: 'note', text: 'Copia el enlace y mándaselo a tu pareja o a quien te ayude a pagar. Se abre con tus números exactos.' },
        ],
      },
      {
        heading: 'Cómo fijar el presupuesto de tu boda',
        blocks: [
          { type: 'p', text: 'Empieza con lo que tienes, no con lo que cuestan las bodas. Tres números deciden tu presupuesto:' },
          { type: 'list', items: [
            '**Lo que ya ahorraste** y puedes gastar sin tocar tu fondo de emergencia.',
            '**Lo que puedes ahorrar** cada mes de aquí a la boda.',
            '**Lo que dará la familia,** si alguien lo ofrece. Pregunta pronto, y pregunta si es una cantidad fija o para algo en particular, como el vestido o la barra.',
          ] },
          { type: 'p', text: 'Súmalos y ese es tu total. Luego decide tu número de invitados, porque define todo lo demás: la comida, las bebidas, las sillas, las mesas, las invitaciones, los recuerdos y muchas veces el lugar se cobran por persona.' },
          { type: 'h3', text: 'El costo por invitado' },
          { type: 'p', text: 'Divide tu presupuesto entre tu número de invitados para ver cuánto puede costar cada uno, con todo incluido. La calculadora muestra este número arriba. Si te parece bajo para la boda que quieres, tienes dos palancas: un presupuesto más grande o una lista de invitados más corta. Quitar 20 invitados suele ahorrar más que cualquier otro cambio.' },
          { type: 'note', text: '¿No sabes cuántos vendrán? La [calculadora de invitados](/es/blog/cuantos-invitados-vendran) lo estima grupo por grupo, para que presupuestes para los invitados que de verdad estarán ahí.' },
        ],
      },
      {
        heading: 'A dónde se va el dinero: un reparto típico del presupuesto',
        blocks: [
          { type: 'p', text: 'Estos son los porcentajes de los que parte la calculadora, basados en lo que reportan gastar las parejas en Canadá, Estados Unidos y el Reino Unido. Tu boda será distinta, pero son un buen primer borrador.' },
          { type: 'list', items: [
            '**Comida y bebida: alrededor del 28 %.** El rubro más grande, y crece con cada invitado. Los paquetes de barra, los meseros y las propinas son parte de él.',
            '**Lugar y renta de mobiliario: alrededor del 18 %.** Algunos lugares incluyen mesas, sillas y mantelería; otros cobran cada cosa.',
            '**Fotografía y video: alrededor del 12 %.** Las fotos son lo que te queda. Muchas parejas lo ponen como prioridad.',
            '**Vestuario y belleza: alrededor del 8 %.** Vestido o traje, arreglos, zapatos, peinado y maquillaje.',
            '**Flores y decoración: alrededor del 8 %.** Los centros de mesa suman rápido, porque hay uno en cada mesa.',
            '**Música y entretenimiento: alrededor del 6 %.** Un DJ o un grupo, más la música de la ceremonia.',
            '**Wedding planner o coordinadora: alrededor del 3 %.** Hasta una coordinadora del día te quita mucho de encima.',
            '**Argollas, pastel, papelería, transporte, recuerdos y oficiante: alrededor del 12 % en conjunto.**',
            '**Una reserva para imprevistos: 5 %.** Impuestos, costos de entrega, horas extra y las cosas que a todos se les olvidan.',
          ] },
          { type: 'h3', text: 'No olvides los impuestos y las propinas' },
          { type: 'p', text: 'Las cotizaciones a menudo no incluyen impuestos, cargos por servicio (muchas veces del 15 al 22 % en el banquete) ni propinas para los proveedores. Pide cada cotización “con todo incluido”, o la reserva se acabará antes del día de la boda.' },
        ],
      },
      {
        heading: '9 formas de ahorrar en tu boda',
        blocks: [
          { type: 'list', items: [
            '**Invita a menos personas.** Cada invitado que no invitas ahorra el costo completo por invitado.',
            '**Elige un viernes, un domingo o la temporada baja.** Los lugares suelen cobrar mucho menos fuera de los sábados de mayo a octubre.',
            '**Elige un lugar que incluya lo básico,** como mesas, sillas, mantelería y montaje, para no rentarlos aparte.',
            '**Sirve un menú inteligente.** El servicio familiar o las estaciones pueden costar menos que la cena servida, y una barra limitada (cerveza, vino y una bebida de la casa) cuesta menos que una barra libre completa.',
            '**Usa flores de temporada y más follaje.** Pregúntale a tu florista qué está en su mejor momento en tu fecha.',
            '**Lleva las flores de la ceremonia a la recepción,** para pagarlas una sola vez.',
            '**Haz digitales los reserva la fecha y las invitaciones.** Sin impresión ni envío, y tus invitados confirman con un toque. Una [página de boda](/es) reúne todos los detalles en un solo enlace.',
            '**Contrata al fotógrafo por menos horas.** La mayoría de los momentos clave pasan en seis o siete.',
            '**Quita lo que tus invitados no van a extrañar.** Los recuerdos, los letreros de bienvenida extra y las fundas de silla son fáciles de eliminar.',
          ] },
          { type: 'try', occasion: 'wedding', text: 'Crea gratis tu página de boda y tus invitaciones' },
        ],
      },
      {
        heading: 'Tu lista para el presupuesto de la boda',
        blocks: [
          { type: 'checklist', items: [
            'Acuerda un total con tu pareja y con quien vaya a aportar',
            'Haz un primer borrador de tu lista de invitados y calcula tu costo por invitado',
            'Elige tus tres prioridades',
            'Aparta un 5 % para imprevistos',
            'Pide a cada proveedor una cotización con todo incluido, con impuestos y cargos por servicio',
            'Lleva los anticipos y las fechas de pago en un solo lugar',
            'Revisa el presupuesto cada mes y mueve dinero entre categorías conforme lleguen las cotizaciones',
          ] },
        ],
      },
      moreTools('/es/blog/calculadora-de-presupuesto-de-boda'),
    ],
    faqs: [
      { q: '¿Cómo reparto el presupuesto de mi boda?', a: 'Un reparto común es alrededor del 28 % para comida y bebida, 18 % para el lugar y la renta de mobiliario, 12 % para fotografía y video, 8 % para el vestuario y otro 8 % para las flores, 6 % para la música, y el resto para las argollas, la wedding planner, el pastel, la papelería, el transporte, los recuerdos y el oficiante, con un 5 % de reserva. La calculadora de esta página ajusta el reparto según tus prioridades.' },
      { q: '¿Cuál es el gasto más grande de una boda?', a: 'La comida y la bebida, seguidas del lugar. Juntas suelen llevarse cerca de la mitad del presupuesto, y las dos crecen con el número de invitados.' },
      { q: '¿Cuánto cuesta una boda por invitado?', a: 'Depende de dónde y cómo celebres. Divide tu presupuesto total entre tu número de invitados para ver tu propio número. La calculadora lo muestra, junto con lo que puedes gastar en comida y bebida por invitado.' },
      { q: '¿Cuánto debemos apartar para imprevistos?', a: 'Alrededor del 5 % de tu total. Cubre impuestos, cargos por servicio, costos de entrega, horas extra y extras de último minuto, que casi todas las bodas tienen.' },
      { q: '¿Qué podemos recortar del presupuesto de la boda?', a: 'La lista de invitados es lo que más ahorra. Después: una fecha fuera de temporada alta, un lugar que incluya el mobiliario, una barra limitada, flores de temporada, invitaciones digitales y quitar los recuerdos.' },
      { q: '¿Quién paga la boda?', a: 'Ya no hay una regla fija. Muchas parejas pagan la mayor parte, y las familias suelen aportar una cantidad o pagar algo en particular. Platíquenlo pronto para que todos sepan qué esperar.' },
    ],
    related: ['invitations', 'event-templates', 'event-reminder-emails', 'find-your-table', 'guest-photo-qr-code', 'custom-domain'],
    cta: { title: 'Ahorra en invitaciones y en la lista de invitados', text: 'Envía invitaciones digitales preciosas, recibe las confirmaciones y ten todos los detalles en una página de boda gratis.' },
  },
  {
    slug: 'calculadora-fecha-limite-confirmacion',
    en: 'rsvp-deadline-calculator',
    seo: {
      title: 'Calculadora de fecha límite de confirmación: ¿cuándo deben responder?',
      description: 'Calculadora gratis de fecha límite de confirmación: obtén tu fecha límite a partir de la fecha de tu evento, y cuándo enviar los reserva la fecha, las invitaciones y los recordatorios.',
      keywords: ['fecha límite de confirmación', 'cuándo deben confirmar los invitados', 'fecha para confirmar asistencia boda', 'con cuánto tiempo enviar las invitaciones de boda', 'confirmación de asistencia', 'cuándo enviar invitaciones'],
    },
    eyebrow: 'Confirmaciones',
    title: 'Calculadora de fecha límite de confirmación',
    lead: 'Elige la fecha de tu evento y dile a la calculadora cuándo necesitan el número final tu banquetero o tu lugar. Fija tu fecha límite de confirmación, con tiempo para perseguir las respuestas tardías, y calcula cuándo enviar los reserva la fecha, las invitaciones y los recordatorios. Copia el texto para tu invitación o agrega todas las fechas a tu calendario.',
    summary: 'Obtén tu fecha límite de confirmación y cuándo enviar los reserva la fecha, las invitaciones y los recordatorios, con un calendario de cada fecha.',
    cardImage: '/images/guides/free-tools/rsvp-deadline-calculator.jpg',
    cardAlt: 'La calculadora de fecha límite de confirmación de MyGala mostrando una fecha límite y un calendario desde los reserva la fecha hasta el día de la boda',
    app: {
      name: 'Calculadora de fecha límite de confirmación',
      description: 'Escribe la fecha de tu evento, el tipo de evento y cuándo necesita el banquetero el número final, y obtén la fecha límite de confirmación, las fechas para enviar los reserva la fecha, las invitaciones y los recordatorios, el texto para la invitación y un archivo de calendario.',
      category: 'UtilitiesApplication',
    },
    published: '2026-11-07',
    readMinutes: 6,
    sections: [
      {
        heading: 'Calculadora de fecha límite de confirmación',
        blocks: [
          { type: 'tool', tool: 'rsvp' },
          { type: 'note', text: '“Agregar estas fechas a mi calendario” descarga un archivo que funciona con Google Calendar, el calendario de Apple y Outlook.' },
        ],
      },
      {
        heading: '¿Cuándo deben confirmar los invitados?',
        blocks: [
          { type: 'p', text: '**En la mayoría de las bodas, de 3 a 4 semanas antes de la fecha.** En las fiestas, de 1 a 2 semanas. Pero la fecha límite correcta no depende del día de la boda, sino del día en que tu banquetero y tu lugar necesitan el número final. Calcula hacia atrás desde ahí:' },
          { type: 'list', items: [
            '**Averigua cuándo se entrega el número final.** La mayoría de los banqueteros lo piden entre 7 y 14 días antes; los lugares en destino y los hoteles pueden pedir 3 semanas o más. Viene en tu contrato.',
            '**Date una semana antes de eso.** Siempre hay invitados que no responden a tiempo, y necesitarás unos días para llamarles y luego acomodar a todos en tu plano de mesas.',
            '**Evita que la fecha límite caiga en fin de semana.** Un viernes o un día entre semana se recuerda mejor, y puedes empezar a dar seguimiento al día siguiente.',
          ] },
          { type: 'note', text: 'La calculadora lo hace por ti, y si la fecha límite cae en fin de semana, la recorre al viernes anterior.' },
        ],
      },
      {
        heading: 'Cuándo enviar las invitaciones',
        blocks: [
          { type: 'p', text: 'Tus invitados necesitan unas cuatro semanas para responder. Envía las invitaciones con tiempo suficiente para que las tengan:' },
          { type: 'list', items: [
            '**Bodas:** invitaciones de 6 a 8 semanas antes, reserva la fecha de 6 a 8 meses antes.',
            '**Bodas en destino:** invitaciones unas 12 semanas antes, reserva la fecha de 9 a 12 meses antes, para que tus invitados puedan reservar el viaje.',
            '**Fiestas y celebraciones:** invitaciones de 3 a 4 semanas antes. El reserva la fecha es opcional.',
            '**Galas y eventos de empresa:** invitaciones unas 6 semanas antes, reserva la fecha unos 3 meses antes.',
          ] },
          { type: 'p', text: '¿Las envías cerca de unas fiestas o vacaciones? Suma una o dos semanas, porque la gente anda ocupada y de viaje.' },
        ],
      },
      {
        heading: 'Cómo escribir la fecha límite de confirmación',
        blocks: [
          { type: 'p', text: 'Que sea corta y que esté donde nadie pueda pasarla por alto: en la invitación, en la tarjeta de confirmación y en tu página. Algunas formas de decirlo:' },
          { type: 'list', items: [
            '“Favor de confirmar antes del viernes 7 de mayo”',
            '“Por favor confirma tu asistencia antes del 7 de mayo para apartarte un lugar”',
            '“Se agradecerá su confirmación a más tardar el siete de mayo” (formal)',
            '“¡Avísanos antes del 7 de mayo!” (informal)',
          ] },
          { type: 'p', text: 'Incluir el día de la semana hace que la fecha se recuerde mejor. Si pides elección de menú o alergias, dilo junto a la fecha límite.' },
        ],
      },
      {
        heading: 'Cómo conseguir las confirmaciones tardías',
        blocks: [
          { type: 'p', text: 'Cuenta con que entre el 10 y el 20 % de tus invitados no responderá a tiempo. Es normal, y por eso la fecha límite va una semana antes del número final. Para tener respuestas más rápido:' },
          { type: 'list', items: [
            '**Haz que responder sea fácil.** Confirmar en línea les toma segundos desde cualquier teléfono, sin timbres ni sobres.',
            '**Envía un recordatorio una semana antes de la fecha límite.** En MyGala, los [recordatorios por correo](/es/funciones) pueden salir solos.',
            '**Luego da seguimiento en persona.** Un mensaje o una llamada al día siguiente de la fecha límite consigue una respuesta casi siempre.',
            '**Toma la falta de respuesta como un no** solo después de intentar contactarlos, y avísales.',
          ] },
          { type: 'try', text: 'Recibe las confirmaciones en línea gratis' },
        ],
      },
      moreTools('/es/blog/calculadora-fecha-limite-confirmacion'),
    ],
    faqs: [
      { q: '¿Con cuánta anticipación debe ser la fecha límite de confirmación de una boda?', a: 'Unas 3 a 4 semanas antes de la boda, o una semana antes de que tu banquetero y tu lugar necesiten el número final. Así queda tiempo para dar seguimiento a los invitados que no respondan y terminar el plano de mesas.' },
      { q: '¿Con cuánta anticipación envío las invitaciones de boda?', a: 'De 6 a 8 semanas antes de la boda, para que tus invitados tengan unas cuatro semanas para responder antes de la fecha límite. Para una boda en destino, envíalas unas 12 semanas antes.' },
      { q: '¿Cuándo debe ser la fecha límite de confirmación de una fiesta?', a: 'Más o menos de 1 a 2 semanas antes, según cuándo necesite el número tu lugar o tu banquetero. Envía las invitaciones de 3 a 4 semanas antes de la fiesta.' },
      { q: '¿Qué hago si los invitados no confirman a tiempo?', a: 'Contáctalos en persona al día siguiente de la fecha límite, por mensaje, llamada o correo. La mayoría simplemente lo olvidó. Poner la fecha límite una semana antes del número final te da tiempo para hacerlo.' },
      { q: '¿La fecha límite puede caer en fin de semana?', a: 'Es mejor un día entre semana, muchas veces un viernes. Se recuerda más fácil, y puedes dar seguimiento a los invitados tardíos el siguiente día hábil.' },
      { q: '¿Los invitados pueden confirmar en línea?', a: 'Sí. Con una página de evento o de boda en MyGala, tus invitados confirman desde cualquier teléfono o computadora, sin aplicación ni cuenta, y tú ves todas las respuestas y el número de invitados en un solo lugar.' },
    ],
    related: ['invitations', 'event-reminder-emails', 'find-your-table', 'event-templates', 'custom-sections', 'password-protection'],
    cta: { title: 'Todas las confirmaciones en un solo lugar', text: 'Envía invitaciones con un botón para confirmar, recuerda a tus invitados automáticamente y mira tu número de invitados de un vistazo. Empezar es gratis.' },
  },
  {
    slug: 'cuantos-invitados-vendran',
    en: 'guest-count-planner',
    seo: {
      title: 'Calculadora de invitados: ¿cuántos invitados vendrán de verdad?',
      description: 'Calculadora de invitados gratis: mira cuántos de tus invitados probablemente vendrán, si caben en tu lugar, y cuántas mesas y platillos necesitas.',
      keywords: ['calculadora de invitados', 'cuántos invitados vendrán a mi boda', 'lista de invitados boda', 'porcentaje de asistencia boda', 'a cuántas personas invitar a una boda', 'cuántos invitados confirman'],
    },
    eyebrow: 'Lista de invitados',
    title: 'Calculadora de invitados',
    lead: 'No todos los que invitas vendrán, y cuántos dicen que sí depende de quiénes son y de qué tan lejos viajan. Escribe cuántas personas invitarás de cada grupo, y la calculadora estima cuántas estarán ahí, lo compara con tu lugar y calcula mesas y banquete. Luego sigue leyendo para armar tu lista de invitados.',
    summary: 'Mira cuántos de tus invitados probablemente vendrán, si caben en tu lugar, y cuántas mesas y cuánto banquete necesitas.',
    cardImage: '/images/guides/free-tools/guest-count-planner.jpg',
    cardAlt: 'La calculadora de invitados de MyGala estimando cuántos de los invitados vendrán, con un medidor de capacidad del lugar',
    app: {
      name: 'Calculadora de invitados',
      description: 'Escribe cuántas personas invitas de cada grupo (familia, amigos, compañeros de trabajo, acompañantes, niños) y qué tan lejos viajan, y obtén el número esperado de invitados con un rango probable, el espacio libre en el lugar, las mesas necesarias y el costo del banquete.',
      category: 'UtilitiesApplication',
    },
    published: '2026-11-07',
    readMinutes: 6,
    sections: [
      {
        heading: 'Calculadora de invitados',
        blocks: [
          { type: 'tool', tool: 'guests' },
          { type: 'note', text: 'Planea para el extremo alto del rango. Si vienen más personas de las esperadas, aun así habrá lugar y comida para todos.' },
        ],
      },
      {
        heading: '¿Qué porcentaje de los invitados viene de verdad?',
        blocks: [
          { type: 'p', text: 'En una boda local, **alrededor del 75 al 85 % de las personas que invitas** suele decir que sí. El número cambia mucho según el grupo, por eso la calculadora pregunta por cada uno:' },
          { type: 'list', items: [
            '**Familia cercana: alrededor del 95 %.** No faltarán.',
            '**Amigos cercanos: alrededor del 90 %.**',
            '**Familia extendida: alrededor del 80 %.**',
            '**Otros amigos: alrededor del 75 %.**',
            '**Amigos de tus papás: alrededor del 70 %.**',
            '**Compañeros de trabajo: alrededor del 60 %.**',
          ] },
          { type: 'h3', text: 'El viaje lo cambia todo' },
          { type: 'p', text: 'Cuando los invitados tienen que tomar un avión o reservar hotel, pueden venir menos. Si viaja más o menos la mitad, espera alrededor de un 10 % menos de síes; en una boda en destino, muchas veces solo asiste del 50 al 70 %. La familia cercana es la excepción, porque viene casi sin importar la distancia.' },
          { type: 'p', text: 'Las fechas también cuentan. Los puentes y días festivos, la mitad del invierno y el poco aviso bajan los números, mientras que un sábado de verano con mucha anticipación los sube.' },
        ],
      },
      {
        heading: 'Cómo armar tu lista de invitados',
        blocks: [
          { type: 'list', items: [
            '**Empieza con tu número.** Tu presupuesto y tu lugar ponen un límite. Divide tu presupuesto entre tu costo por invitado, y revisa la capacidad del lugar. La [calculadora de presupuesto](/es/blog/calculadora-de-presupuesto-de-boda) te muestra tu costo por invitado.',
            '**Anota a todos primero,** y luego divídelos en grupos: imprescindibles, nos gustaría invitar, y si hay lugar.',
            '**Reparte la lista de forma justa.** Una forma común es la mitad para la pareja y un cuarto para cada familia, o un tercio para cada parte.',
            '**Pon reglas y respétalas.** Por ejemplo: nada de compañeros de trabajo que no ves fuera de la oficina, acompañantes solo para invitados con pareja, o nada de niños salvo los de la familia. Las reglas hacen más fáciles las conversaciones difíciles.',
            '**Usa una lista A y una lista B.** Envía las invitaciones de la lista B conforme lleguen los no, al menos 6 semanas antes de la boda para que no parezca de último momento.',
          ] },
          { type: 'note', text: 'Cuenta a cada persona, no cada invitación. Una familia de cuatro son cuatro invitados, cuatro platillos y cuatro sillas.' },
        ],
      },
      {
        heading: 'Mesas, sillas y banquete',
        blocks: [
          { type: 'p', text: 'Las mesas redondas suelen ser para 8 o 10 personas. La calculadora divide tu extremo alto probable entre el tamaño de la mesa, para que no te falten lugares. No olvides las mesas extra: una mesa de honor o de los novios, una mesa de niños y una para las comidas de los proveedores si tu contrato las incluye.' },
          { type: 'p', text: 'Los banqueteros cobran por el número final que les das, aunque vengan menos personas. Por eso importa una [fecha límite de confirmación](/es/blog/calculadora-fecha-limite-confirmacion) firme: convierte tu estimado en un número real antes de entregar el número final.' },
          { type: 'try', text: 'Lleva tu lista de invitados y tus confirmaciones gratis' },
        ],
      },
      moreTools('/es/blog/cuantos-invitados-vendran'),
    ],
    faqs: [
      { q: '¿Qué porcentaje de los invitados a una boda asiste?', a: 'En una boda local, normalmente entre el 75 y el 85 %. La familia y los amigos cercanos vienen más que los compañeros de trabajo y los conocidos lejanos, y viene menos gente cuando tiene que viajar. En una boda en destino, lo común es entre el 50 y el 70 %.' },
      { q: '¿A cuántas personas invito para tener 100 invitados?', a: 'En una boda local, unas 120 a 130 invitaciones. En una boda en destino, cerca de 150. La calculadora de esta página te da un número más preciso según a quién invites.' },
      { q: '¿Debo planear para todos los que invito?', a: 'Planea tu lugar para el extremo alto del rango probable, no para todos. Si tu lugar solo cabe el número que invitas, lo más seguro es no invitar a más de los que caben.' },
      { q: '¿Los acompañantes y los niños cuentan como invitados?', a: 'Sí. Cuenta a cada persona que necesitará una silla y una comida. Los niños pueden tener un menú más barato, pero igual necesitan silla.' },
      { q: '¿Cuántos invitados no suelen confirmar?', a: 'Entre el 10 y el 20 % no responde a tiempo. La mayoría contesta cuando le das seguimiento con un mensaje o una llamada.' },
      { q: '¿Cómo llevo el registro de quién viene?', a: 'Recibe las confirmaciones en línea. En MyGala, tus invitados responden en tu página de evento o de boda, y tú ves cada respuesta, cuántas personas vienen en cada invitación y el total en un solo lugar.' },
    ],
    related: ['invitations', 'find-your-table', 'event-reminder-emails', 'event-templates', 'password-protection', 'guest-photo-qr-code'],
    cta: { title: 'Convierte tu lista de invitados en respuestas', text: 'Envía invitaciones, recibe confirmaciones con el número de personas de cada invitación y mira tu número real de invitados. Empezar es gratis.' },
  },
  {
    slug: 'paleta-de-colores-de-boda',
    en: 'wedding-colour-palette',
    seo: {
      title: 'Generador de paletas de colores de boda y guía',
      description: 'Arma la paleta de colores de tu boda: elige uno de 20 estilos y un color que te encante, y obtén colores que combinen. Además, cuántos colores usar y cuáles cuestan más.',
      keywords: ['paleta de colores de boda', 'colores de boda', 'generador de paletas de colores boda', 'cómo elegir los colores de mi boda', 'combinaciones de colores para boda', 'cuántos colores usar en una boda'],
    },
    eyebrow: 'Colores de boda',
    title: 'Cómo elegir la paleta de colores de tu boda',
    lead: '¿No sabes por dónde empezar? Responde tres preguntas rápidas, elige un estilo y un color que te encante, y el generador arma el resto de tu paleta. Luego sigue leyendo para saber qué pensar primero, cuántos colores usar y cuáles cuestan más.',
    summary: 'Un generador de paletas con 20 estilos de boda, más qué tener en cuenta, cuántos colores usar y cuáles cuestan más.',
    cardImage: '/images/guides/wedding-colour-palette/palette-generator.jpg',
    cardAlt: 'Una paleta de colores de boda en rosa empolvado, durazno y salvia en una invitación para Emma y Liam y en cinco vestidos de damas',
    app: {
      name: 'Generador de paletas de colores de boda',
      description: 'Elige un estilo de boda y un color principal, y obtén una paleta que combine: un segundo color, un acento, follaje, un neutro y un metal, con una vista previa en una invitación y en los vestidos de las damas.',
    },
    published: '2026-10-26',
    readMinutes: 9,
    sections: [
      {
        heading: 'Generador de paletas de colores de boda',
        blocks: [
          { type: 'palette-tool' },
          { type: 'note', text: 'Copia el enlace a tu paleta y mándaselo a tu pareja, a tu cortejo o a tu florista. Se abre con tus colores exactos.' },
        ],
      },
      {
        heading: 'Antes de elegir: 8 cosas a considerar',
        blocks: [
          { type: 'p', text: 'Tus colores aparecerán en tus flores, en tu cortejo, en tus invitaciones y en cada foto, así que vale la pena pensarlo un poco antes. Empieza por lo que no puedes cambiar, y luego suma lo que te encanta.' },
          { type: 'h3', text: '1. Tu lugar' },
          { type: 'p', text: 'Tu lugar ya tiene colores: la alfombra, las paredes, las sillas, las cortinas y la vista. Mira fotos de otras bodas ahí y construye alrededor de lo que no puedes cambiar. Un salón con una alfombra roja estampada va a pelear con una paleta pastel, mientras que un jardín o una carpa blanca van con casi todo.' },
          { type: 'h3', text: '2. La temporada' },
          { type: 'p', text: 'Cada temporada sugiere sus colores: pasteles en primavera, colores vivos y azules en verano, naranjas cálidos y vino en otoño, tonos profundos, plata y verde pino en invierno. Puedes ir contra la temporada, pero las flores de temporada en tus colores son más fáciles de conseguir y suelen costar menos.' },
          { type: 'h3', text: '3. La hora y la luz' },
          { type: 'p', text: 'La luz del día muestra los colores tal como son. De noche, con luces cálidas y velas, los azules y los morados se ven más oscuros y los grises pueden verse sucios, mientras que los colores cálidos brillan. Si la mayor parte de tu boda pasa de noche, mira tus colores con luz cálida antes de decidir.' },
          { type: 'h3', text: '4. El ambiente que quieres' },
          { type: 'p', text: 'Los colores suaves y apagados se sienten románticos y relajados. Los colores profundos se sienten formales y dramáticos. Los colores vivos se sienten divertidos. Decide primero el ambiente, y los colores serán más fáciles de elegir.' },
          { type: 'h3', text: '5. Tu cortejo' },
          { type: 'p', text: 'Tu cortejo llevará tus colores en casi todas las fotos. Los tonos medios como el azul empolvado, la salvia, el malva y el rosa empolvado le quedan bien a la mayoría de los tonos de piel, mientras que los tonos muy pálidos y los fluorescentes le quedan a menos personas. Muchas marcas de vestidos de damas ofrecen los mismos colores en todos sus modelos, así que revisa que tu tono exista antes de enamorarte de él.' },
          { type: 'h3', text: '6. Cómo se verá en las fotos' },
          { type: 'p', text: 'Las fotos son lo que más dura. Las paletas muy pálidas pueden desaparecer con el sol fuerte, los colores fluorescentes pueden verse duros y los muy oscuros pierden detalle de noche. Los tonos medios con un color más profundo se ven bien en fotos casi en cualquier lugar. Los colores de moda pueden envejecer tus fotos más rápido que los clásicos.' },
          { type: 'h3', text: '7. Tu presupuesto' },
          { type: 'p', text: 'Algunos colores cuestan más trabajo conseguirlos, sobre todo en flores y en renta de mobiliario. Mira [qué colores cuestan más](#colores-y-presupuesto) más abajo.' },
          { type: 'h3', text: '8. Lo que significa para ustedes' },
          { type: 'p', text: 'Tus colores pueden contar una historia: las flores de su primera cita, el lugar donde se comprometieron, sus raíces o su equipo favorito. Los colores también tienen significado en muchas culturas. El rojo es de buena suerte en las bodas chinas e indias, por ejemplo, mientras que el blanco es color de luto en algunas tradiciones. Si sus familias vienen de culturas distintas, vale la pena preguntar.' },
        ],
      },
      {
        heading: '¿Cuántos colores debe tener una paleta de boda?',
        blocks: [
          { type: 'p', text: '**De tres a cinco.** La mayoría de las paletas de boda tienen:' },
          { type: 'list', items: [
            '**Uno o dos colores principales,** los que más ven los invitados: el cortejo, las flores, las invitaciones.',
            '**Un acento,** en toques pequeños: listones, botonieres, el pastel, los letreros.',
            '**Un neutro,** como marfil, blanco, crema o gris, para la mantelería, la papelería y los fondos.',
          ] },
          { type: 'p', text: 'El follaje y los metales como el dorado, el latón o la plata no suelen contar como colores. Van con todo y unen la paleta.' },
          { type: 'h3', text: 'La regla 60-30-10' },
          { type: 'p', text: 'Los diseñadores suelen repartir un espacio en un 60 % de un color, un 30 % de un segundo y un 10 % de un acento. En una boda, eso suele significar mantelería y papelería casi todas neutras, tu color principal en las flores y el cortejo, y tu acento en los detalles. La barra bajo tu paleta en el generador muestra la misma idea.' },
          { type: 'p', text: 'Dos colores pueden verse sencillos y elegantes. Más de cinco suele verse cargado, a menos que esa sea la idea, como en una boda de flores silvestres o de arcoíris.' },
        ],
      },
      {
        heading: '¿Qué colores de boda cuestan más (y cuáles menos)?',
        id: 'colores-y-presupuesto',
        blocks: [
          { type: 'p', text: 'Ningún color es caro por sí solo, pero algunos necesitan artículos más especiales, o buscar más, para lograrlos. Estos son los lugares donde tus colores más afectan tu presupuesto.' },
          { type: 'h3', text: 'Las flores' },
          { type: 'p', text: 'Las flores blancas, marfil y rosa pálido son las más fáciles de conseguir todo el año, y el follaje llena mucho espacio por poco dinero. Las flores azules de verdad son escasas (las principales son la espuela de caballero, la hortensia y el aciano), así que las paletas azules suelen poner el azul con listones y mantelería. Las flores muy oscuras, como el vino profundo o casi negro, son limitadas y suelen costar más, igual que las flores teñidas o pintadas. Pregúntale a tu florista qué flores en tus colores estarán de temporada en tu fecha: las flores locales de temporada casi siempre cuestan menos que las importadas.' },
          { type: 'h3', text: 'Mantelería y renta de mobiliario' },
          { type: 'p', text: 'Las rentadoras tienen blanco, marfil y negro en grandes cantidades, así que suelen ser lo más barato. Los colores especiales, el terciopelo, las lentejuelas y los estampados son más escasos y suelen costar más. Un truco común: deja los manteles neutros y pon tus colores en las servilletas y los caminos de mesa.' },
          { type: 'h3', text: 'Invitaciones y papelería' },
          { type: 'p', text: 'Imprimir a color cuesta más o menos lo mismo que en negro, pero el foil metálico, el letterpress, los sobres de color y las tintas especiales encarecen cada pieza. Una [invitación](/es/funciones) digital y una página de boda muestran toda tu paleta sin costo extra, así que puedes guardar el foil para unas cuantas piezas impresas.' },
          { type: 'h3', text: 'La ropa del cortejo' },
          { type: 'p', text: 'Los vestidos en los colores estándar de una marca son los que menos cuestan. Los teñidos a la medida, o igualar un tono exacto entre marcas distintas, cuestan más y tardan más. Pedirle a tu cortejo que use cualquier vestido de tu familia de color (cualquier tono de verde, por ejemplo) es más fácil para su bolsillo y se ve precioso en las fotos.' },
          { type: 'h3', text: 'El pastel' },
          { type: 'p', text: 'El betún de color, los detalles pintados a mano y las flores de azúcar suman horas de trabajo. Un pastel blanco o neutro decorado con unas flores en tus colores suele ser la opción económica.' },
          { type: 'note', text: '**Los colores más baratos son los que ya tiene tu lugar.** Los jardines verdes, la madera oscura, las paredes blancas o la vista a un lago son decoración gratis: arma tu paleta alrededor de ellos y necesitarás menos de todo lo demás.' },
        ],
      },
      {
        heading: 'Cómo usar tu paleta',
        blocks: [
          { type: 'p', text: 'Una vez que tengas tu paleta, aquí es donde aparecerán tus colores:' },
          { type: 'list', items: [
            'Los reserva la fecha, las invitaciones y tu página de boda',
            'La ropa del cortejo, las corbatas y los pañuelos',
            'Las flores y el follaje',
            'La mantelería, las servilletas y los caminos de mesa',
            'El pastel y la mesa de postres',
            'Los letreros, los menús y las tarjetas de lugar',
            'Las velas y la iluminación',
          ] },
          { type: 'h3', text: 'Comparte los mismos códigos de color' },
          { type: 'p', text: 'Cada color del generador tiene un código de seis caracteres, como #C99A93. Manda los códigos a tu florista, a quien hace tu papelería y a tu wedding planner junto con una imagen de tu paleta, para que todos trabajen con los mismos colores.' },
          { type: 'h3', text: 'Mira muestras reales' },
          { type: 'p', text: 'Las pantallas muestran los colores de forma distinta. Antes de pedir vestidos o mantelería, consigue muestras de tela y míralas juntas, con luz de día y con luz cálida.' },
          { type: 'h3', text: 'Coordina, no iguales' },
          { type: 'p', text: 'No todo tiene que ser exactamente del mismo tono. Unos cuantos tonos de un mismo color, como rubor, rosa empolvado y malva, se ven más ricos que una combinación perfecta, y son mucho más fáciles de conseguir.' },
          { type: 'h3', text: 'Avísales a tus invitados' },
          { type: 'p', text: 'Si quieres que tus invitados usen tus colores, o que los eviten, dilo junto al código de vestimenta en tu página de boda. Aquí te contamos [cómo crear una página de boda](/es/blog/como-crear-una-pagina-web-de-boda) en unos 20 minutos.' },
        ],
      },
      {
        heading: 'Paletas de boda populares por temporada',
        blocks: [
          { type: 'list', items: [
            '**Primavera:** rubor y salvia, lila y amarillo mantequilla, azul empolvado y durazno.',
            '**Verano:** coral y azul mar, aciano y botón de oro, cobalto y limón.',
            '**Otoño:** naranja quemado y vino, terracota y rosa viejo, verde bosque y óxido.',
            '**Invierno:** vino y dorado, azul marino y plata, esmeralda y champaña.',
          ] },
          { type: 'p', text: '¿Quieres ver una de estas? Elige el estilo que le corresponde en el [generador](#palette-tool) y escoge ese color como tu color principal.' },
        ],
      },
      {
        heading: 'Tu lista para la paleta de colores',
        blocks: [
          { type: 'checklist', items: [
            'Mira fotos de tu lugar en la temporada en que te casas',
            'Elige un estilo y un color principal que te encante',
            'Suma un segundo color, un acento y un neutro',
            'Mira muestras de tela con luz de día y con luz cálida',
            'Pregúntale a tu florista qué flores en tus colores están de temporada',
            'Comparte tu paleta con tu pareja, tu cortejo y tus proveedores',
            'Usa tus colores en tus reserva la fecha, tus invitaciones y tu página de boda',
          ] },
        ],
      },
      moreTools('/es/blog/paleta-de-colores-de-boda'),
    ],
    faqs: [
      { q: '¿Cuántos colores debe tener una boda?', a: 'De tres a cinco: uno o dos colores principales, un acento y un neutro como marfil o blanco. El follaje y los metales como el dorado o la plata no suelen contar como colores.' },
      { q: '¿Cómo elijo los colores de mi boda?', a: 'Empieza por lo que no puedes cambiar, tu lugar y la temporada. Luego elige un estilo y un color que te encante, y construye alrededor de él con un segundo color, un acento y un neutro. El generador de esta página lo hace por ti.' },
      { q: '¿Cuáles son los colores de boda más atemporales?', a: 'El marfil, el blanco, el rubor, el champaña, el follaje y el dorado han sido populares durante décadas, y el azul marino, el vino y el esmeralda son colores profundos clásicos. Van con la mayoría de los lugares y temporadas y no envejecen tus fotos.' },
      { q: '¿Cuándo debemos elegir los colores de la boda?', a: 'Después de reservar el lugar y fijar la fecha, normalmente de 9 a 12 meses antes de la boda. Elígelos antes de contratar a la florista o de pedir invitaciones y vestidos.' },
      { q: '¿Qué colores de boda son los más económicos?', a: 'El blanco, el marfil y el follaje, más los colores que estén de temporada en tu fecha. La mantelería de renta en blanco, marfil y negro es la más común y suele ser la más barata, y las invitaciones digitales muestran cualquier color sin costo extra.' },
      { q: '¿Los invitados pueden usar los colores de nuestra boda?', a: 'A algunas parejas les encanta, y otras prefieren que los invitados los eviten para que el cortejo resalte. En cualquier caso, avísales con tu código de vestimenta en tu página de boda.' },
    ],
    related: ['invitations', 'event-templates', 'custom-sections', 'guest-photo-qr-code', 'event-reminder-emails', 'custom-domain'],
    cta: { title: 'Dale vida a tus colores', text: 'Elige un diseño para tu invitación y tu página de boda, ajusta sus colores a tu paleta y compártela con tus invitados. Empezar es gratis.' },
  },
  {
    slug: 'como-crear-una-pagina-web-de-boda',
    en: 'how-to-create-a-wedding-website',
    seo: {
      title: 'Cómo crear una página web de boda: guía paso a paso',
      description: 'Cómo crear la página web de tu boda en cuatro pasos, con capturas: elige un diseño, agrega la fecha y el lugar, activa las confirmaciones y comparte tu enlace. Gratis para empezar en MyGala.',
      keywords: ['cómo crear una página web de boda', 'página de boda', 'página web de boda gratis', 'página de boda paso a paso', 'página de boda con confirmación de asistencia', 'invitación digital de boda'],
    },
    eyebrow: 'Guía paso a paso',
    title: 'Cómo crear la página web de tu boda',
    lead: 'Puedes crear la página web de tu boda en unos 20 minutos. Esta guía recorre los cuatro pasos en MyGala, con una captura de cada uno: elige un diseño, agrega la fecha y el lugar, activa las confirmaciones y comparte tu enlace.',
    summary: 'Los cuatro pasos, con capturas: elige un diseño, agrega la fecha y el lugar, activa las confirmaciones y comparte tu enlace.',
    cardImage: '/images/guides/how-to-create-a-wedding-website/step-2-what-guests-see.webp',
    published: '2026-10-25',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Vamos a seguir a una pareja, Emma y Liam, mientras arman su página. Antes de empezar, ten a la mano sus nombres, la fecha de la boda y la dirección del lugar. La lista de invitados puede venir después. (Las capturas están en inglés; MyGala también está en español.)' },
        ],
      },
      {
        heading: 'Paso 1: elige un diseño',
        blocks: [
          { type: 'p', text: 'Toda página de boda empieza con un diseño. MyGala tiene 8 diseños de boda, desde peonías marfil hasta un bosque a la luz de las velas, y cada uno viene con una invitación a juego. Todos los diseños tienen las mismas funciones, así que elige solo por cómo se ven. Puedes cambiar a otro diseño cuando quieras sin perder tus datos.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-1-choose-a-template.webp', width: 1600, height: 1000, alt: 'La galería de temas de MyGala filtrada en Bodas, con The Day, Love y Nature, cada uno con su invitación y su página lado a lado y un botón para elegir', caption: 'La galería de temas: cada diseño de boda muestra su invitación y su página lado a lado.' },
          { type: 'p', text: 'Luego agrega sus nombres y la fecha, y elige tu dirección web. MyGala te sugiere algunas a partir de sus nombres, como **mygala.ca/emma-y-liam**. Mientras escribes, ves cómo se actualizan tu invitación y tu página en la vista previa.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-1-names-date-address.webp', width: 1600, height: 1000, alt: 'La pantalla de inicio de MyGala con el nombre del evento Emma & Liam, la fecha 12 de junio de 2027, opciones de dirección web y vistas previas en vivo de la invitación y la página', caption: 'Sus nombres, la fecha y su dirección web, con una vista previa en vivo de la invitación y la página.' },
          { type: 'try', occasion: 'wedding', text: 'Elige tu diseño y mira sus nombres en él' },
        ],
      },
      {
        heading: 'Paso 2: agrega la fecha, el lugar y cómo llegar',
        blocks: [
          { type: 'p', text: 'Tu página se abre en el editor. Haz clic en cualquier texto, botón o foto para cambiarlo. Una lista corta a la izquierda te sugiere qué hacer después, empezando por la hora y el lugar.' },
          { type: 'p', text: 'Agrega la hora de inicio y de fin, y luego el nombre y la dirección del lugar. Empieza a escribir la dirección y elígela de la lista: así también se ponen la ciudad y el país en tu portada, y tus invitados tienen un enlace **Cómo llegar** al mapa.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-2-date-and-location.webp', width: 1000, height: 1202, narrow: true, alt: 'La ventana para editar la fecha y el lugar en MyGala, con la fecha 12 de junio de 2027, de 4:00 p. m. a 11:00 p. m., y el lugar Casa Loma en 1 Austin Terrace, Toronto', caption: 'El editor de fecha y lugar: la hora, el lugar y su dirección.' },
          { type: 'p', text: 'Esto es lo que ven tus invitados en su teléfono: sus nombres y la fecha en la portada, y luego los detalles de la ceremonia con el lugar, la dirección y cómo llegar.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-2-what-guests-see.webp', width: 1600, height: 1150, alt: 'Dos teléfonos con la página de boda de Emma y Liam: la portada con sus nombres, la fecha y el botón para confirmar, y la sección de fecha y lugar de Casa Loma con un enlace para llegar', caption: 'Lo que ven tus invitados: la portada, y luego la fecha, el lugar y cómo llegar.' },
          { type: 'note', text: '¿Tienen ceremonia, cóctel y cena? Agrega cada momento a tu **programa del evento** para que tus invitados sepan cuándo y dónde estar todo el día.' },
          { type: 'try', occasion: 'wedding', text: 'Agrega tu lugar y míralo en tu página' },
        ],
      },
      {
        heading: 'Paso 3: activa las confirmaciones',
        blocks: [
          { type: 'p', text: 'Las confirmaciones están activadas desde el principio. Tus invitados llenan un formulario corto en tu página: su nombre y correo, si vienen, cuántas personas vienen con ellos y una nota para ustedes, útil para peticiones de menú y alergias.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-3-rsvp-form.webp', width: 1000, height: 1150, narrow: true, alt: 'El formulario de confirmación en un teléfono, con campos para nombre completo, correo, teléfono, si asistirá, número de invitados y una nota para la pareja, y un botón para enviar', caption: 'El formulario de confirmación que tus invitados llenan en tu página.' },
          { type: 'p', text: 'Cada respuesta llega a tu página de confirmaciones, con cuántos vienen, cuántos no y el total de personas. También puedes:' },
          { type: 'list', items: [
            '**Recibir un correo** cada vez que alguien responde o cambia su respuesta.',
            '**Aceptar respuestas solo de los invitados de tu lista,** para que un enlace reenviado no sume invitados de más.',
            '**Exportar todas las respuestas a una hoja de cálculo** para mandarle el número final a tu banquetero.',
          ] },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-3-rsvp-replies.webp', width: 1600, height: 1000, alt: 'La página de confirmaciones de MyGala con 5 que asisten, 1 que no y 10 invitados en total, con cada respuesta por nombre, estado, número de invitados y nota', caption: 'Todas las respuestas en un solo lugar, con el total de personas y la nota de cada invitado.' },
          { type: 'note', text: 'Pon tu fecha límite de confirmación unas 3 a 4 semanas antes de la boda, para tener tiempo de darle el número final a tu banquetero y a tu lugar. La [calculadora de fecha límite](/es/blog/calculadora-fecha-limite-confirmacion) te calcula la fecha exacta.' },
          { type: 'try', occasion: 'wedding', text: 'Activa las confirmaciones de tu boda' },
        ],
      },
      {
        heading: 'Paso 4: comparte tu enlace',
        blocks: [
          { type: 'p', text: 'Cuando tu página esté lista, haz clic en **Compartir** arriba del editor. Copia tu enlace, o mándalo directo a WhatsApp, Facebook, correo o mensaje de texto. Tus invitados solo abren el enlace: no necesitan aplicación ni cuenta.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-4-share-your-link.webp', width: 1600, height: 1000, alt: 'El menú para compartir de MyGala abierto sobre la página de Emma y Liam, con un botón para copiar el enlace y opciones para WhatsApp, Facebook, X, LinkedIn, Telegram, correo y mensaje de texto', caption: 'El menú para compartir: copia tu enlace o mándalo por WhatsApp, correo o mensaje.' },
          { type: 'p', text: 'Para algo más formal, diseña una invitación que combine con tu página. Cambia el texto, las fuentes y los colores, y envíala por correo, mensaje de texto o WhatsApp, o imprímela. Un código QR en la invitación lleva a tus invitados directo al formulario de confirmación.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-4-matching-invitation.webp', width: 1600, height: 1000, alt: 'El diseñador de invitaciones de MyGala con los datos de Emma y Liam, el texto editable y una vista previa de la invitación a juego con un código QR', caption: 'El diseñador de invitaciones: una invitación que combina con tu página, con un código QR para confirmar.' },
          { type: 'try', occasion: 'wedding', text: 'Crea tu página de boda y compártela hoy' },
        ],
      },
      {
        heading: 'Antes de compartirla',
        blocks: [
          { type: 'checklist', items: [
            'Abre tu página en tu teléfono como lo haría un invitado',
            'Revisa la fecha, los horarios y la dirección del lugar',
            'Mándate una confirmación de prueba para ver que te llegue',
            'Agrega tu mensaje de bienvenida y una foto de portada que te encante',
            'Pon el enlace en tus reserva la fecha y tus invitaciones',
          ] },
          { type: 'note', text: '¿No sabes qué más poner en tu página? Mira [qué incluir en la página web de tu boda](/es/blog/que-incluir-en-la-pagina-web-de-boda), desde el programa hasta la mesa de regalos y los datos de viaje.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Puedo crear una página web de boda gratis?', a: 'Sí. En MyGala puedes crear y compartir la página de tu boda gratis, con todos los diseños, las confirmaciones, la lista de invitados, la cuenta regresiva, la fecha y el lugar, y el programa. Las invitaciones por correo, mensaje de texto y WhatsApp también son gratis, igual que la mesa de regalos. MyGala Live Party, un solo pago por página de boda, suma extras como la presentación de fotos, los recordatorios y tu propio dominio.' },
      { q: '¿Cuánto tiempo toma crear una página de boda?', a: 'Unos 20 minutos para lo esencial: elegir un diseño, agregar sus nombres, la fecha y el lugar, y activar las confirmaciones. Puedes seguir agregando detalles, fotos y el programa conforme avancen sus planes.' },
      { q: '¿Puedo cambiar de diseño después?', a: 'Sí. Puedes cambiar a otro diseño cuando quieras, y sus nombres, la fecha, el lugar, las confirmaciones y los demás datos se quedan igual.' },
      { q: '¿Los invitados necesitan una aplicación o una cuenta para confirmar?', a: 'No. Tus invitados abren tu enlace en cualquier navegador de su teléfono o computadora y llenan el formulario. No hay nada que descargar ni cuenta que crear.' },
      { q: '¿Los invitados pueden confirmar por toda su familia?', a: 'Sí. El formulario pregunta cuántas personas vienen con cada invitado, así que una persona puede responder por todos, y tu página de confirmaciones muestra el total.' },
    ],
    related: ['event-templates', 'invitations', 'event-reminder-emails', 'guest-photo-qr-code', 'custom-sections', 'custom-domain'],
    cta: { title: 'Crea la página web de tu boda', text: 'Elige un diseño, agrega la fecha y el lugar, activa las confirmaciones y comparte un solo enlace con todos tus invitados. Empezar es gratis.' },
  },
  {
    slug: 'lista-para-planear-una-boda',
    en: 'wedding-planning-checklist',
    seo: {
      title: 'La lista completa para planear tu boda',
      description: 'Una lista mes a mes para planear tu boda, desde la primera plática sobre el presupuesto, más de 12 meses antes, hasta las notas de agradecimiento, con consejos para no perder el rumbo.',
      keywords: ['lista para planear una boda', 'checklist de boda', 'cronograma de boda', 'cómo planear una boda', 'pendientes de boda', 'lista de boda mes a mes'],
    },
    eyebrow: 'Planear la boda',
    title: 'La lista completa para planear tu boda',
    lead: 'La mayoría de las bodas toman de 12 a 18 meses de planeación, y las parejas que disfrutan ese tiempo suelen ser las que lo dividen en pasos pequeños y con fecha. Esta lista te lleva desde la primera plática sobre el presupuesto hasta las notas de agradecimiento, agrupada según cuánto tiempo antes conviene hacer cada cosa.',
    summary: 'Desde la primera plática sobre el presupuesto hasta las notas de agradecimiento: cada pendiente de la boda, agrupado según cuánto tiempo antes conviene hacerlo.',
    cardImage: '/images/themes/the-day/arch.jpeg',
    published: '2026-10-15',
    readMinutes: 8,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Toma el calendario como una guía, no como un reglamento. Si vas a planear en seis meses, empieza de todas formas por arriba y avanza rápido por las primeras secciones. Los lugares y proveedores más buscados se reservan primero, así que van antes que cualquier cosa decorativa.' },
        ],
      },
      {
        heading: 'Más de 12 meses antes: pon los cimientos',
        blocks: [
          { type: 'p', text: 'Todas las decisiones que siguen dependen de tres números: tu presupuesto, tu número de invitados y tu fecha. Defínelos primero. La [calculadora de presupuesto de boda](/es/blog/calculadora-de-presupuesto-de-boda) gratis reparte tu presupuesto entre cada categoría, y la [calculadora de invitados](/es/blog/cuantos-invitados-vendran) estima cuántas de las personas que invitas vendrán.' },
          { type: 'checklist', items: [
            'Platiquen juntos lo que imaginan: tamaño, estilo, temporada, formal o relajada',
            'Fijen un presupuesto total y acuerden quién aporta qué',
            'Hagan un borrador de la lista de invitados para tener un número aproximado',
            'Decidan si tendrán wedding planner o coordinadora del día',
            'Elijan dos o tres fechas posibles',
            'Visiten lugares y reserven la ceremonia y la recepción',
            'Empiecen una hoja de cálculo o herramienta compartida para el presupuesto, los invitados y los proveedores',
            'Pídanles a sus damas, padrinos y cortejo que los acompañen',
            'Infórmense sobre un seguro para la boda',
          ] },
          { type: 'image', src: '/images/themes/the-day/arch.jpeg', alt: 'Un arco floral de ceremonia frente a filas de sillas blancas en un jardín' },
          { type: 'p', text: 'Una vez firmado el contrato del lugar, su fecha es real. Todo lo demás se reserva alrededor de ella.' },
        ],
      },
      {
        heading: 'De 9 a 12 meses antes: reserva a los proveedores grandes',
        blocks: [
          { type: 'p', text: 'Los proveedores que solo pueden atender una boda por día llenan su calendario primero. Asegúralos ahora.' },
          { type: 'checklist', items: [
            'Contrata a tu fotógrafo y a tu videógrafo',
            'Contrata el banquete, si el lugar no lo incluye',
            'Contrata a tu grupo o a tu DJ',
            'Empieza a buscar la ropa de la boda; los vestidos pueden tardar de 6 a 9 meses en llegar',
            'Elige los colores de tu boda con nuestro [generador de paletas](/es/blog/paleta-de-colores-de-boda)',
            'Crea una [página de boda](/es) con la fecha, el lugar, los datos de viaje y las preguntas frecuentes',
            'Aparta bloques de habitaciones de hotel para los invitados de fuera',
            'Reserva una sesión de fotos de compromiso, si la quieren',
            'Envía los reserva la fecha, sobre todo para bodas en destino o en temporada de fiestas',
          ] },
          { type: 'note', text: 'Una [página de boda](/es) te ahorra decenas de preguntas repetidas después. Pon el enlace en tus reserva la fecha para que tus invitados sepan dónde buscar.' },
        ],
      },
      {
        heading: 'De 6 a 9 meses antes: define el estilo',
        blocks: [
          { type: 'p', text: 'Con lo más importante reservado, esta etapa es de estilo y de la experiencia de tus invitados.' },
          { type: 'checklist', items: [
            'Contrata al oficiante y platiquen la estructura de la ceremonia',
            'Contrata a tu florista y decide los ramos, los centros de mesa y las flores de la ceremonia',
            'Elige la ropa del cortejo y comparte las fechas límite para pedirla',
            'Arma tu mesa de regalos y agrégala a tu [página](/es)',
            'Contrata peinado y maquillaje y agenda las pruebas',
            'Planea la cena de ensayo y reserva el lugar',
            'Empieza a planear la luna de miel y revisa la vigencia de los pasaportes',
            'Reserva los extras: cabina de fotos, iluminación, juegos de jardín, videógrafo si aún no lo tienes',
          ] },
          { type: 'image', src: '/images/themes/love/photo-1.jpeg', alt: 'Una novia con un ramo de rosas rosa pálido y crema', caption: 'Los ramos, los centros de mesa y las flores de la ceremonia se deciden en esta etapa.' },
        ],
      },
      {
        heading: 'De 3 a 6 meses antes: cierra los detalles',
        blocks: [
          { type: 'p', text: 'Es cuando las piezas más pequeñas y prácticas caen en su lugar.' },
          { type: 'checklist', items: [
            'Pide las invitaciones y la papelería: programas, menús, tarjetas de lugar',
            'Cierra la lista de invitados y junta las direcciones',
            'Elige y pide las argollas, con tiempo para ajustarlas o grabarlas',
            'Haz una degustación y encarga el pastel o los postres',
            'Reserva la renta de mobiliario: mesas, sillas, mantelería, carpas, vajilla',
            'Organiza el transporte de los novios, del cortejo y de los invitados si hace falta',
            'Revisa los requisitos del registro civil o la licencia de matrimonio donde se casan, incluidos los plazos y las identificaciones',
            'Compra los zapatos y los accesorios y agenda la primera prueba del vestido',
            'Elige las lecturas de la ceremonia y empieza a escribir sus votos si los escribirán ustedes',
          ] },
          { type: 'image', src: '/images/themes/the-day/photo-1.jpeg', alt: 'Dos argollas de matrimonio en la palma de una mano', caption: 'Pide las argollas con tiempo para ajustarlas o grabarlas.' },
        ],
      },
      {
        heading: 'De 1 a 3 meses antes: salen las invitaciones y se afinan los planes',
        blocks: [
          { type: 'p', text: 'Las invitaciones suelen salir de 6 a 8 semanas antes, con una fecha límite de confirmación de 3 a 4 semanas antes de la boda. La [calculadora de fecha límite](/es/blog/calculadora-fecha-limite-confirmacion) te da tus fechas exactas.' },
          { type: 'checklist', items: [
            'Envía las invitaciones y fija tu fecha límite de confirmación',
            'Haz un borrador del itinerario del día con tu wedding planner, el lugar y el fotógrafo',
            'Dale a tu fotógrafo la lista de fotos familiares que no pueden faltar',
            'Manda a tu DJ o grupo las canciones que deben sonar y las que no',
            'Compra los regalos para tu cortejo y tus papás',
            'Haz la última prueba de peinado y maquillaje',
            'Tramita tu licencia o tus papeles de matrimonio dentro de su vigencia',
            'Planea las bolsas de bienvenida para los invitados de fuera',
            'Da seguimiento a los invitados que no han confirmado',
          ] },
          { type: 'image', src: '/images/themes/nature/rsvp.jpeg', alt: 'Zapatos de boda, un moño, las argollas y una tarjeta que dice “Our Wedding” junto a rosas crema', caption: 'Las invitaciones salen de 6 a 8 semanas antes del día.' },
        ],
      },
      {
        heading: 'Las últimas semanas: confirma todo',
        blocks: [
          { type: 'p', text: 'Ahora la meta es delegar lo más posible para que puedas estar presente el día de la boda.' },
          { type: 'h3', text: 'De 2 a 4 semanas antes' },
          { type: 'checklist', items: [
            'Da el número final al banquetero y al lugar',
            'Haz el plano de mesas y pide las tarjetas de lugar',
            'Confirma horarios de llegada, direcciones y contactos con cada proveedor',
            'Haz la última prueba del vestido o del traje',
            'Usa tus zapatos de boda para domarlos',
            'Prepara sobres con las propinas y los pagos finales, marcados por proveedor',
          ] },
          { type: 'h3', text: 'La semana de la boda' },
          { type: 'checklist', items: [
            'Comparte el itinerario del día con tu cortejo y tus proveedores',
            'Asigna a una persona que resuelva las dudas de los proveedores ese día',
            'Arma un kit de emergencia: seguros, quitamanchas, analgésicos, cargador del teléfono',
            'Haz la maleta de la luna de miel',
            'Ve al ensayo y a la cena de ensayo',
            'Duerme bien la noche antes del gran día',
          ] },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_reception.jpg', alt: 'Una mesa de recepción con platos blancos, menús y un centro de mesa de flores blancas y follaje', caption: 'El número final, el plano de mesas y las tarjetas de lugar se juntan en las últimas semanas.' },
        ],
      },
      {
        heading: 'Después de la boda',
        blocks: [
          { type: 'checklist', items: [
            'Devuelve lo rentado y lo prestado',
            'Envía notas de agradecimiento en unos tres meses',
            'Registra tu acta o licencia de matrimonio firmada, si el oficiante no lo hace',
            'Actualiza tu nombre en identificaciones y cuentas, si lo vas a cambiar',
            'Deja reseñas a los proveedores que te encantaron',
            'Conserva tu vestido y tu ramo, si quieres guardarlos',
          ] },
        ],
      },
      {
        heading: 'Algunos consejos para hacerlo más fácil',
        blocks: [
          { type: 'p', text: '**Ten todo en un solo lugar.** Un solo documento o herramienta compartida para los invitados, el presupuesto, los contratos y las fechas evita la locura de buscar entre correos.' },
          { type: 'p', text: '**Agrega un colchón del 10 al 15 % a tu presupuesto.** Los gastos pequeños como envíos, propinas, arreglos y rentas de último minuto suman rápido.' },
          { type: 'p', text: '**Delega pronto.** Dale a amigos o familiares de confianza tareas concretas, para que el día fluya sin que tengas que dirigirlo.' },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_toast.png', alt: 'Una pareja y sus invitados levantando copas de champaña para brindar' },
          { type: 'p', text: 'Sobre todo, cuiden un poco de tiempo para ustedes dos. La lista existe para servir al día, no al revés.' },
        ],
      },
    ],
    related: ['event-templates', 'invitations', 'event-reminder-emails', 'guest-photo-qr-code', 'livestream', 'custom-domain'],
    cta: { title: 'Todos los detalles para tus invitados en un solo lugar', text: 'Crea una página de boda gratis con tu fecha, el lugar, el programa y las confirmaciones, y comparte un solo enlace con todos tus invitados.' },
  },
  {
    slug: 'que-incluir-en-la-pagina-web-de-boda',
    en: 'how-to-make-a-wedding-website',
    seo: {
      title: 'Qué incluir en la página web de tu boda: la lista completa',
      description: 'Qué incluir en la página web de tu boda: lo esencial que busca todo invitado (fecha, lugar, programa, confirmación), los extras que te agradecerán y una lista para palomear.',
      keywords: ['qué incluir en una página de boda', 'qué poner en la página web de mi boda', 'lista para página de boda', 'ideas para página de boda', 'secciones de una página de boda', 'diseños de página de boda'],
    },
    eyebrow: 'Páginas de boda',
    title: 'Qué incluir en la página web de tu boda',
    lead: 'La página web de tu boda es el enlace al que tus invitados vuelven desde el reserva la fecha hasta la mañana siguiente. Esto es todo lo que debe tener, para que nadie tenga que volver a escribirte para pedir la dirección.',
    summary: 'Lo esencial que busca todo invitado, los extras que te agradecerán y una lista para palomear.',
    cardImage: '/images/themes/love/aisle.jpeg',
    published: '2026-08-20',
    readMinutes: 7,
    sections: [
      {
        heading: 'Por qué necesitas una página de boda',
        blocks: [
          { type: 'p', text: 'Las invitaciones impresas tienen espacio para la fecha, el lugar y una tarjeta de confirmación. Tus invitados necesitan mucho más: dónde hospedarse, qué ponerse, a qué hora sale el transporte, si los niños están invitados y dónde está la mesa de regalos. Una [página de boda](/es) lo reúne todo en un solo lugar, y puedes actualizarla cuando quieras sin reimprimir nada.' },
          { type: 'p', text: 'También te ahorra tiempo. En lugar de contestar las mismas preguntas por mensaje, mandas un enlace. En lugar de seguir las confirmaciones entre correos y llamadas, cada respuesta llega a una sola lista de invitados.' },
          { type: 'note', text: '¿Todavía no haces la tuya? Nuestra [guía paso a paso para crear una página de boda](/es/blog/como-crear-una-pagina-web-de-boda) te lleva con capturas, desde elegir el diseño hasta compartir tu enlace.' },
          { type: 'image', src: '/images/themes/love/aisle.jpeg', alt: 'Un pasillo de ceremonia junto al mar con sillas y bases doradas con flores, que lleva a un arco floral frente al océano', caption: 'En destino o en tu ciudad, los invitados necesitan los mismos detalles en un solo lugar.' },
        ],
      },
      {
        heading: 'Lo esencial que debe tener toda página de boda',
        blocks: [
          { type: 'p', text: 'Estas son las secciones que los invitados buscan primero. Todas vienen gratis en cualquier [página de boda](/es) de MyGala.' },
          { type: 'list', items: [
            '**Sus nombres, la fecha y un mensaje de bienvenida.** La portada es lo primero que ven, así que usa una foto que te encante y una o dos líneas sobre su historia.',
            '**Una cuenta regresiva** para el gran día, que tus invitados (y tú) revisarán más seguido de lo que crees.',
            '**Los detalles de la ceremonia y la recepción,** con la hora, el lugar, la dirección y un mapa para llegar.',
            '**El programa.** Un programa del día, o de todo el fin de semana, desde el coctel de bienvenida hasta el brunch de despedida.',
            '**Un formulario de confirmación** con el número de invitados, para que una persona pueda responder por todos los suyos. Las respuestas llegan a tu lista de invitados, que puedes exportar a una hoja de cálculo. También puedes importar tu lista desde una hoja de cálculo o tus contactos.',
            '**Una galería de fotos** de su sesión de compromiso o de sus momentos favoritos juntos.',
            '**Tu idioma.** Muestra la página en español, inglés o francés, para que todas las familias puedan leerla.',
          ] },
          { type: 'image', src: '/images/themes/nature/photo-1.jpeg', alt: 'Una ceremonia en el bosque con un arco de tela, luces colgantes, velas y sillas de madera', caption: 'Agrega el lugar con un mapa, para que tus invitados encuentren la ceremonia aunque sea en el bosque.' },
        ],
      },
      {
        heading: 'Los extras que tus invitados te agradecerán',
        blocks: [
          { type: 'p', text: 'Estas funciones hacen más fáciles las semanas antes de la boda, y el día mismo, para todos. Las tres primeras son gratis en cualquier página; las demás vienen con [MyGala Live Party](/es/live-party), un solo pago por página de boda, o una por una por separado.' },
          { type: 'list', items: [
            '**Viaje, hoteles, código de vestimenta y preguntas frecuentes** en secciones propias, escritas a tu manera.',
            '**Una mesa de regalos** con el enlace a cualquier tienda o lista, y tu propio mensaje sobre los regalos.',
            '**Invitaciones** que combinan con tu página, por correo, mensaje de texto o WhatsApp, con confirmación de un toque.',
            '**Recordatorios por correo** que salen solos un mes, una semana o un día antes.',
            '**Códigos QR para las fotos de los invitados** en las mesas de la recepción, para que suban sus fotos a tu página sin aplicación (gratis hasta 50 fotos).',
            '**Una transmisión en vivo** de la ceremonia para la familia que no puede viajar, más peticiones de canciones para el DJ.',
            '**Contraseña para tu página,** si prefieres que solo tus invitados la vean.',
          ] },
          { type: 'cta', title: 'Empieza hoy la página de tu boda', text: 'Todos los diseños, las confirmaciones, el programa y la cuenta regresiva son gratis. Agrega Live Party solo cuando lo necesites.', button: 'Crea la página de tu boda' },
        ],
      },
      {
        heading: 'Un diseño que combine con tu boda',
        blocks: [
          { type: 'p', text: 'El diseño marca el ambiente antes de que tus invitados lean una palabra. Elige uno que vaya con tu lugar y tu estilo, desde flores clásicas color marfil hasta un bosque a la luz de las velas o una ceremonia fresca en la playa. En MyGala todos los diseños de boda incluyen todas las funciones, así que eliges solo por cómo se ven, y puedes cambiar de diseño cuando quieras sin perder tus datos. ¿Aún no decides tus colores? Prueba nuestro [generador de paletas de colores](/es/blog/paleta-de-colores-de-boda).' },
          { type: 'templates', slugs: ['the-day', 'love', 'nature', 'quiet-coastal', 'midnight-botanical', 'vilma'] },
          { type: 'p', text: 'Abre cualquiera de los diseños de arriba para ver completa cómo se verá tu página para tus invitados.' },
          { type: 'cta', title: 'Crea la página de tu boda', text: 'Elige un diseño, agrega sus nombres y la fecha, y tu página está lista para compartir. Empezar es gratis.', button: 'Crea la página de tu boda' },
        ],
      },
      {
        heading: 'Una dirección web fácil de escribir',
        blocks: [
          { type: 'p', text: 'Tu dirección web es lo que va en tus reserva la fecha y tus invitaciones, así que que sea corta y fácil de escribir. Cada página de MyGala tiene una dirección gratis como **mygala.ca/emma-y-liam**. Si quieres la tuya propia, como emmayliam.com, puedes conectar un dominio propio con Live Party o por separado.' },
        ],
      },
      {
        heading: 'Revísala y comparte el enlace',
        blocks: [
          { type: 'p', text: 'Antes de compartirla, abre tu página en tu teléfono como lo haría un invitado. Revisa la fecha, los horarios y las direcciones, y mándate una confirmación de prueba para ver que te llegue.' },
          { type: 'p', text: 'Luego comparte el enlace en todos lados: en tus reserva la fecha y tus invitaciones, en tus grupos de chat y por correo. Pon tu fecha límite de confirmación unas 3 a 4 semanas antes de la boda para tener tiempo de darle el número final a tu banquetero.' },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_venue.jpg', alt: 'Una ceremonia en un jardín con telas rosas sobre un arco de madera y sillas blancas en el pasto' },
        ],
      },
      {
        heading: 'Tu lista para la página de boda',
        blocks: [
          { type: 'checklist', items: [
            'Elige un diseño que combine con tu boda',
            'Elige una dirección web corta, o conecta tu propio dominio',
            'Agrega sus nombres, la fecha, la foto de portada y el mensaje de bienvenida',
            'Agrega los detalles de la ceremonia y la recepción con el mapa',
            'Agrega el programa del día o del fin de semana',
            'Activa las confirmaciones e importa tu lista de invitados',
            'Agrega viaje, hotel, código de vestimenta y mesa de regalos',
            'Elige el idioma de tu página',
            'Revísala en tu teléfono y mándate una confirmación de prueba',
            'Comparte el enlace en tus reserva la fecha y tus invitaciones',
          ] },
          { type: 'note', text: '¿También planeas el resto de la boda? Nuestra [lista completa para planear tu boda](/es/blog/lista-para-planear-una-boda) cubre cada pendiente, desde 12 meses antes hasta las notas de agradecimiento.' },
        ],
      },
    ],
    faqs: [
      { q: '¿Cuánto cuesta una página de boda?', a: 'Una página de boda de MyGala es gratis para crear y compartir, con todos los diseños, las confirmaciones, la lista de invitados, la cuenta regresiva, los detalles del evento y el programa. Las invitaciones por correo, mensaje de texto y WhatsApp también son gratis. MyGala Live Party es un solo pago por página de boda (no es una suscripción) que suma funciones como la presentación de fotos, los recordatorios, la transmisión en vivo, un dominio propio y espacio para hasta 500 fotos de invitados (las páginas gratis tienen 50). Cada una de esas funciones también se vende por separado.' },
      { q: '¿Qué debe decir la primera sección de una página de boda?', a: 'Sus nombres, la fecha y la ciudad, con una foto que les encante y una o dos líneas de bienvenida. Los invitados deben ver de un vistazo de quién es la boda y cuándo, con el botón para confirmar a la mano.' },
      { q: '¿Cuándo debe estar lista nuestra página de boda?', a: 'Idealmente antes de enviar los reserva la fecha, unos 8 a 12 meses antes de la boda, para poner el enlace en ellos. Empieza con la fecha y el lugar, y agrega lo demás conforme lo vayas reservando.' },
      { q: '¿Podemos conservar la página después de la boda?', a: 'Sí. Tu página se queda en línea como recuerdo después de la boda.' },
    ],
    related: ['event-templates', 'invitations', 'guest-photo-qr-code', 'event-reminder-emails', 'custom-sections', 'custom-domain'],
    cta: { title: 'Crea la página de tu boda', text: 'Elige un diseño de boda, agrega tus datos y comparte un solo enlace con todos tus invitados. Empezar es gratis.' },
  },
];
