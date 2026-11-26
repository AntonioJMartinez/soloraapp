import type { LocalizedBlogArticle } from "@/lib/blog-posts"

/*
 * 2027 planning guides.
 * Event times were computed with astronomy-engine 2.1.19 (https://github.com/cosinekitty/astronomy)
 * on 2026-11-17 and checked against the Instituto Geográfico Nacional page for the
 * 2 August 2027 eclipse. Update `articleModifiedDates` when any figure changes.
 */

const eclipseSources = [
  { href: "https://astronomia.ign.es/en/web/guest/eclipses-de-sol-y-luna/eclipse-total-sol-de-2-de-agosto-2027", label: "Instituto Geográfico Nacional (IGN): Total solar eclipse, 2 August 2027" },
  { href: "https://science.nasa.gov/eclipses/safety/", label: "NASA: Eclipse viewing safety" },
  { href: "https://github.com/cosinekitty/astronomy", label: "Astronomy Engine (open-source ephemeris used for Solora's calculations)" },
]

const calendarSources = [
  { href: "https://www.imo.net/resources/calendar/", label: "International Meteor Organization: Meteor shower calendar" },
  { href: "https://astronomia.ign.es/en/web/guest/eclipses-de-sol-y-luna/eclipse-total-sol-de-2-de-agosto-2027", label: "Instituto Geográfico Nacional (IGN): 2 August 2027 eclipse" },
  { href: "https://github.com/cosinekitty/astronomy", label: "Astronomy Engine (open-source ephemeris used for Solora's calculations)" },
]

export const eclipse2027: { en: LocalizedBlogArticle; es: LocalizedBlogArticle } = {
  en: {
    title: "Total Solar Eclipse 2 August 2027 in Spain: Where, Time and Duration",
    description: "Plan the 2 August 2027 total solar eclipse from Cádiz, Tarifa, Málaga, Ceuta or Melilla: official times, totality durations, Sun altitude and a photography plan.",
    excerpt: "On 2 August 2027 the Moon's shadow crosses the Strait of Gibraltar. Here is where totality reaches Spain, how long it lasts and how to plan the morning.",
    imageAlt: "Total solar eclipse with the solar corona around the dark Moon",
    sections: [
      { heading: "Where is the 2 August 2027 total eclipse visible in Spain?", paragraphs: [
        "The total solar eclipse of Monday 2 August 2027 crosses the Strait of Gibraltar from west to east. According to Spain's Instituto Geográfico Nacional (IGN), the band of totality covers Ceuta, Melilla, almost all of the province of Cádiz, much of the province of Málaga and the southernmost areas of Granada and Almería. Totality happens in the morning, around 10:45–10:50 Spanish peninsular time (CEST, UTC+2).",
        "Outside that band the eclipse is partial. The IGN states that the maximum obscuration will be at least 70% anywhere in Spain, from the north of the peninsula to the Canary Islands. Solora's calculation for Madrid gives about 86% of the Sun's disc covered at around 10:51.",
      ] },
      { heading: "Times and duration of totality by location", paragraphs: [
        "The longest totality in Spanish territory is in Ceuta. On the peninsula, the Tarifa and Campo de Gibraltar area sits closest to the centre line. Always confirm the exact times for your municipality in the IGN tools before travelling: a few kilometres can change the duration by tens of seconds.",
      ], table: { caption: "Totality on 2 August 2027 (Spanish peninsular time, CEST)", headers: ["Location", "Totality begins", "Duration", "Source"], rows: [
        ["Ceuta", "10:45", "4 min 48 s", "IGN"],
        ["Melilla", "10:48", "4 min 34 s", "IGN"],
        ["Tarifa", "10:44", "≈4 min 40 s", "Solora calculation"],
        ["Cádiz", "10:45", "2 min 54 s", "IGN"],
        ["Málaga", "10:48", "1 min 48 s", "IGN"],
        ["Madrid", "Partial only", "≈86% maximum at 10:51", "Solora calculation"],
      ] } },
      { heading: "Why 2027 is easier to photograph than the 2026 eclipse", paragraphs: [
        "The 12 August 2026 eclipse happened with the Sun very low over the western horizon at sunset, so horizon obstructions and haze decided many results. In 2027 the eclipse is mid-morning: Solora's calculation puts the Sun roughly 37–39 degrees above the east-southeast horizon in Cádiz, Tarifa and Málaga during totality. A high Sun makes the horizon far less critical and leaves you free to choose a foreground.",
        "The trade-off is summer heat, crowds and coastal haze or levante wind around the Strait. Plan shade, water and an arrival before 9:30, when the partial phase begins.",
      ] },
      { heading: "A planning checklist for the morning", paragraphs: [
        "Use the weeks before the eclipse to choose a primary site and a backup inside the band of totality, then use the final 48 hours to decide between them with cloud and wind forecasts.",
      ], bullets: [
        "Check that your exact site is inside the band of totality and note its duration.",
        "Look at the Sun's direction and altitude for 10:45 at your site in Solora's Sun-path map or AR view.",
        "Pick a backup location reachable by a different road in case of traffic or local cloud.",
        "Use certified ISO 12312-2 eclipse glasses for every partial phase; remove them only during totality.",
        "Fit a proper solar filter to cameras, binoculars and telescopes for the partial phases.",
        "Arrive early: traffic in the Campo de Gibraltar and on ferry routes to Ceuta will be heavy.",
      ] },
      { heading: "Photography plan", paragraphs: [
        "Rehearse with a filtered lens on the Sun the week before. During the partial phases, shoot through the solar filter at a fixed interval. Remove the filter only when totality starts and bracket exposures widely to capture the inner and outer corona, then refit it before the Sun reappears. If this is your first total eclipse, keep one camera on an automatic sequence and spend most of totality looking up.",
      ] },
      { heading: "What comes next for Spain", paragraphs: [
        "Spain gets a third consecutive solar eclipse on 26 January 2028, an annular eclipse visible from the peninsula. According to the IGN, after 2027 no total solar eclipse will be visible from Spain again until 2053.",
      ] },
    ],
    faqs: [
      { question: "What time is the 2027 eclipse in Spain?", answer: "Totality in Spain happens between about 10:44 and 10:50 CEST on Monday 2 August 2027, depending on location. The partial phase starts around 9:30 and ends before noon." },
      { question: "Where will the 2027 eclipse last longest in Spain?", answer: "Ceuta has the longest totality in Spanish territory, 4 minutes 48 seconds according to the IGN. On the peninsula, the Tarifa area is longest, at about 4 minutes 40 seconds by Solora's calculation." },
      { question: "Will the 2027 eclipse be total in Madrid, Seville or Barcelona?", answer: "No. Only the far south (Cádiz, much of Málaga, the coast of Granada and Almería) plus Ceuta and Melilla see totality. The rest of Spain sees a deep partial eclipse of at least 70%." },
      { question: "Is it safe to look at the eclipse?", answer: "Only during totality. For every partial phase use certified ISO 12312-2 eclipse glasses or a proper solar filter on optics; sunglasses are not safe." },
    ],
    sources: eclipseSources,
    relatedLinks: [
      { href: "/blog/astronomical-events-2027", label: "Astronomical events calendar 2027" },
      { href: "/sun-tracker-app", label: "Check the Sun's direction and altitude with Solora" },
      { href: "/blog/total-solar-eclipse-august-2026", label: "The 12 August 2026 eclipse in Spain" },
    ],
    ctaTitle: "Plan your eclipse morning with Solora",
    ctaDescription: "Save your primary and backup sites, preview the Sun's position at totality and compare cloud forecasts in the final days.",
  },
  es: {
    title: "Eclipse total del 2 de agosto de 2027 en España: dónde, hora y duración",
    description: "Planifica el eclipse total del 2 de agosto de 2027 desde Cádiz, Tarifa, Málaga, Ceuta o Melilla: horas oficiales, duración de la totalidad, altura del Sol y plan fotográfico.",
    excerpt: "El 2 de agosto de 2027 la sombra de la Luna cruza el Estrecho de Gibraltar. Dónde será total en España, cuánto dura y cómo planificar la mañana.",
    imageAlt: "Eclipse total de Sol con la corona solar alrededor de la Luna",
    sections: [
      { heading: "¿Dónde se verá total el eclipse del 2 de agosto de 2027 en España?", paragraphs: [
        "El eclipse total de Sol del lunes 2 de agosto de 2027 cruza el Estrecho de Gibraltar de oeste a este. Según el Instituto Geográfico Nacional (IGN), la franja de totalidad abarca Ceuta, Melilla, casi toda la provincia de Cádiz, gran parte de la de Málaga y las zonas más meridionales de Granada y Almería. La totalidad será por la mañana, hacia las 10:45–10:50 hora oficial peninsular.",
        "Fuera de esa franja el eclipse será parcial. El IGN indica que el oscurecimiento máximo será de al menos el 70 % en cualquier punto de España, desde el norte peninsular hasta Canarias. El cálculo de Solora para Madrid da en torno a un 86 % del disco solar cubierto hacia las 10:51.",
      ] },
      { heading: "Hora y duración de la totalidad por localidad", paragraphs: [
        "La totalidad más larga del territorio español será en Ceuta. En la península, la zona de Tarifa y el Campo de Gibraltar es la más cercana a la línea central. Confirma siempre las horas exactas de tu municipio en el IGN antes de viajar: unos pocos kilómetros cambian la duración en decenas de segundos.",
      ], table: { caption: "Totalidad el 2 de agosto de 2027 (hora oficial peninsular)", headers: ["Localidad", "Inicio de la totalidad", "Duración", "Fuente"], rows: [
        ["Ceuta", "10:45", "4 min 48 s", "IGN"],
        ["Melilla", "10:48", "4 min 34 s", "IGN"],
        ["Tarifa", "10:44", "≈4 min 40 s", "Cálculo de Solora"],
        ["Cádiz", "10:45", "2 min 54 s", "IGN"],
        ["Málaga", "10:48", "1 min 48 s", "IGN"],
        ["Madrid", "Solo parcial", "≈86 % máximo a las 10:51", "Cálculo de Solora"],
      ] } },
      { heading: "Por qué 2027 es más fácil de fotografiar que el eclipse de 2026", paragraphs: [
        "El eclipse del 12 de agosto de 2026 ocurrió con el Sol muy bajo sobre el horizonte oeste al atardecer, así que los obstáculos y la calima decidieron muchos resultados. En 2027 el eclipse es a media mañana: según el cálculo de Solora, el Sol estará a unos 37–39 grados sobre el horizonte este-sureste en Cádiz, Tarifa y Málaga durante la totalidad. Con el Sol alto, el horizonte importa mucho menos y puedes elegir el primer plano con libertad.",
        "A cambio habrá calor veraniego, mucha gente y posible calima o levante en el Estrecho. Planifica sombra, agua y llegar antes de las 9:30, cuando empieza la fase parcial.",
      ] },
      { heading: "Lista de comprobación para la mañana del eclipse", paragraphs: [
        "Usa las semanas previas para elegir un lugar principal y uno de reserva dentro de la franja de totalidad, y las últimas 48 horas para decidir entre ellos con la previsión de nubes y viento.",
      ], bullets: [
        "Comprueba que tu punto exacto está dentro de la franja de totalidad y anota su duración.",
        "Revisa la dirección y la altura del Sol a las 10:45 en tu ubicación con el mapa de trayectoria solar o la vista AR de Solora.",
        "Elige una ubicación de reserva a la que se llegue por otra carretera, por si hay atascos o nubes locales.",
        "Usa gafas de eclipse certificadas ISO 12312-2 en todas las fases parciales; quítatelas solo durante la totalidad.",
        "Coloca un filtro solar adecuado en cámaras, prismáticos y telescopios durante las fases parciales.",
        "Llega pronto: el tráfico en el Campo de Gibraltar y en los ferris a Ceuta será intenso.",
      ] },
      { heading: "Plan fotográfico", paragraphs: [
        "Ensaya la semana anterior apuntando al Sol con el filtro puesto. Durante las fases parciales, dispara a través del filtro a intervalos fijos. Quita el filtro solo cuando empiece la totalidad y haz un horquillado amplio de exposiciones para captar la corona interior y exterior; vuelve a ponerlo antes de que reaparezca el Sol. Si es tu primer eclipse total, deja una cámara en secuencia automática y dedica la mayor parte de la totalidad a mirar el cielo.",
      ] },
      { heading: "Lo que viene después para España", paragraphs: [
        "España encadena un tercer eclipse solar consecutivo el 26 de enero de 2028, un eclipse anular visible desde la península. Según el IGN, después de 2027 no habrá otro eclipse total de Sol visible desde España hasta 2053.",
      ] },
    ],
    faqs: [
      { question: "¿A qué hora es el eclipse de 2027 en España?", answer: "La totalidad en España ocurre entre las 10:44 y las 10:50 aproximadamente (hora oficial peninsular) del lunes 2 de agosto de 2027, según la localidad. La fase parcial empieza hacia las 9:30 y termina antes del mediodía." },
      { question: "¿Dónde durará más el eclipse de 2027 en España?", answer: "Ceuta tiene la totalidad más larga del territorio español, 4 minutos y 48 segundos según el IGN. En la península, la zona de Tarifa es la más larga, unos 4 minutos y 40 segundos según el cálculo de Solora." },
      { question: "¿Será total en Madrid, Sevilla o Barcelona?", answer: "No. Solo el extremo sur (Cádiz, gran parte de Málaga, la costa de Granada y Almería) y Ceuta y Melilla verán la totalidad. El resto de España verá un eclipse parcial profundo, de al menos el 70 %." },
      { question: "¿Es seguro mirar el eclipse?", answer: "Solo durante la totalidad. En todas las fases parciales usa gafas certificadas ISO 12312-2 o un filtro solar adecuado en los instrumentos; las gafas de sol no protegen." },
    ],
    sources: eclipseSources.map((source) => source.label.startsWith("NASA") ? { ...source, label: "NASA: Seguridad al observar eclipses" } : source),
    relatedLinks: [
      { href: "/blog/astronomical-events-2027", label: "Calendario astronómico 2027" },
      { href: "/sun-tracker-app", label: "Consulta la dirección y altura del Sol con Solora" },
      { href: "/fotografiar-eclipse-solar-2026-seguridad", label: "Cómo fotografiar un eclipse solar con seguridad" },
      { href: "/blog/total-solar-eclipse-august-2026", label: "El eclipse del 12 de agosto de 2026 en España" },
    ],
    ctaTitle: "Planifica la mañana del eclipse con Solora",
    ctaDescription: "Guarda tu ubicación principal y la de reserva, previsualiza la posición del Sol en la totalidad y compara la previsión de nubes en los últimos días.",
  },
}

const calendarRowsEn = [
  ["3–4 January", "Quadrantid meteor shower", "Good: Moon only ~13% lit"],
  ["22 January", "Supermoon: closest full Moon of 2027 (≈357,600 km)", "Moonrise compositions"],
  ["6 February", "Annular solar eclipse", "South America and the South Atlantic; not visible from Spain"],
  ["11 February", "Jupiter at opposition", "Best Jupiter of the year, visible all night"],
  ["19 February", "Mars at opposition", "A distant opposition: Mars appears small"],
  ["20–21 February", "Penumbral lunar eclipse", "Subtle shading; night-time in Europe"],
  ["20 March", "March equinox", "Sun rises due east, sets due west"],
  ["22–23 April", "Lyrid meteor shower", "Poor: nearly full Moon"],
  ["5–6 May", "Eta Aquariid meteor shower", "New Moon; best before dawn, low radiant from Spain"],
  ["21 June", "June solstice", "Longest day in the northern hemisphere"],
  ["2 August", "Total solar eclipse", "Total in southern Spain, Ceuta and Melilla"],
  ["12–13 August", "Perseid meteor shower", "Fair: watch after moonset, before dawn"],
  ["23 September", "September equinox", "Sun rises due east, sets due west"],
  ["18 October", "Saturn at opposition", "Best Saturn of the year"],
  ["21–22 October", "Orionid meteor shower", "Moderate: half-lit Moon"],
  ["17–18 November", "Leonid meteor shower", "Poor: bright waxing Moon"],
  ["13–14 December", "Geminid meteor shower", "Poor: full Moon on 13 December"],
  ["22 December", "December solstice", "Shortest day in the northern hemisphere"],
]

const calendarRowsEs = [
  ["3–4 de enero", "Cuadrántidas", "Buenas: Luna iluminada solo ~13 %"],
  ["22 de enero", "Superluna: la luna llena más cercana de 2027 (≈357.600 km)", "Composiciones con salida de Luna"],
  ["6 de febrero", "Eclipse anular de Sol", "Sudamérica y Atlántico sur; no visible desde España"],
  ["11 de febrero", "Júpiter en oposición", "El mejor Júpiter del año, visible toda la noche"],
  ["19 de febrero", "Marte en oposición", "Oposición lejana: Marte se verá pequeño"],
  ["20–21 de febrero", "Eclipse penumbral de Luna", "Sombreado sutil; de noche en Europa"],
  ["20 de marzo", "Equinoccio de marzo", "El Sol sale por el este exacto y se pone por el oeste"],
  ["22–23 de abril", "Líridas", "Malas: Luna casi llena"],
  ["5–6 de mayo", "Eta Acuáridas", "Luna nueva; mejor antes del alba, radiante bajo desde España"],
  ["21 de junio", "Solsticio de junio", "El día más largo en el hemisferio norte"],
  ["2 de agosto", "Eclipse total de Sol", "Total en el sur de España, Ceuta y Melilla"],
  ["12–13 de agosto", "Perseidas", "Regulares: observa tras la puesta de la Luna, antes del alba"],
  ["23 de septiembre", "Equinoccio de septiembre", "El Sol sale por el este exacto y se pone por el oeste"],
  ["18 de octubre", "Saturno en oposición", "El mejor Saturno del año"],
  ["21–22 de octubre", "Oriónidas", "Moderadas: Luna a medio iluminar"],
  ["17–18 de noviembre", "Leónidas", "Malas: Luna creciente brillante"],
  ["13–14 de diciembre", "Gemínidas", "Malas: luna llena el 13 de diciembre"],
  ["22 de diciembre", "Solsticio de diciembre", "El día más corto en el hemisferio norte"],
]

export const astronomicalEvents2027: { en: LocalizedBlogArticle; es: LocalizedBlogArticle } = {
  en: {
    title: "Astronomical Events 2027: Eclipses, Meteor Showers, Supermoons",
    description: "Every major sky event of 2027 with dates and Moon conditions: the 2 August total solar eclipse, meteor showers, the January supermoon, oppositions and solstices.",
    excerpt: "The 2027 sky calendar at a glance, with the Moon's interference for each meteor shower so you know which nights are worth the trip.",
    imageAlt: "Night sky with meteors over a dark landscape",
    sections: [
      { heading: "What are the biggest astronomical events of 2027?", paragraphs: [
        "The headline event of 2027 is the total solar eclipse of 2 August, which is total across the Strait of Gibraltar, southern Spain, North Africa and Egypt. The other highlights are the Quadrantid meteor shower in early January under a dark sky, the closest full Moon of the year on 22 January, and the oppositions of Jupiter (11 February), Mars (19 February) and Saturn (18 October).",
        "2027 is a quiet year for lunar eclipses: all three (20 February, 18 July and 17 August) are penumbral, which only dims the Moon slightly. It is also a difficult year for the Perseids, Leonids and Geminids, because the Moon is bright on their peak nights.",
      ] },
      { heading: "2027 astronomical calendar", paragraphs: [
        "Dates are given for Europe. Meteor shower peaks can shift by a few hours; the Moon note tells you how much moonlight competes with fainter meteors on the peak night.",
      ], table: { caption: "Main sky events of 2027", headers: ["Date", "Event", "Planning note"], rows: calendarRowsEn } },
      { heading: "Best meteor shower nights of 2027", paragraphs: [
        "With a thin Moon, the Quadrantids on 3–4 January are the best-placed major shower of the year, though they need clear, cold winter nights and a short peak. The Eta Aquariids coincide with the new Moon in early May but their radiant rises late from Spain. For the Perseids, the Moon is about 84% lit on 12–13 August but sets after midnight, leaving the darkest hours before dawn. The Geminids, usually the strongest shower, peak beside the full Moon of 13 December, so expect only bright meteors.",
      ] },
      { heading: "Supermoons in 2027", paragraphs: [
        "The full Moon of 22 January 2027 is the closest of the year, at about 357,600 km from Earth by Solora's calculation. It is the only full Moon of 2027 that meets the common supermoon definition; the following ones move steadily farther away until July and August. For landscape photography, the most useful moment is moonrise on the evening of 21 or 22 January, when the Moon is low and can be framed with a foreground.",
      ] },
      { heading: "How to turn the calendar into a plan", paragraphs: [
        "A calendar tells you when; a plan tells you where and whether. Save your candidate locations in Solora, check the Moon's phase, rise and set times and the cloud forecast for each date, and decide a few days ahead instead of on the night.",
      ], bullets: [
        "Prioritise events with little moonlight for meteors and the Milky Way.",
        "Use Moon rise and set times to find dark windows on bright-Moon nights.",
        "Check cloud cover and transparency 48 hours before and again on the day.",
        "Have a backup site in a different weather zone for one-off events like the eclipse.",
      ] },
    ],
    faqs: [
      { question: "Is there a solar eclipse in 2027?", answer: "Yes, two. An annular eclipse on 6 February 2027 is visible from South America and the South Atlantic, and a total solar eclipse on 2 August 2027 is total across southern Spain, North Africa and Egypt." },
      { question: "When is the supermoon in 2027?", answer: "The closest full Moon of 2027 is on 22 January, at about 357,600 km from Earth." },
      { question: "Are there lunar eclipses in 2027?", answer: "Only penumbral ones, on 20 February, 18 July and 17 August 2027. Penumbral eclipses cause a subtle dimming that is hard to notice by eye." },
      { question: "What is the best meteor shower of 2027?", answer: "The Quadrantids on 3–4 January have the darkest sky of the major showers in 2027. The Perseids are still worth watching before dawn on 12–13 August after the Moon sets." },
    ],
    sources: calendarSources,
    relatedLinks: [
      { href: "/blog/total-solar-eclipse-august-2027", label: "Total solar eclipse 2 August 2027 in Spain" },
      { href: "/moon-phase-calendar-app", label: "Moon phase calendar app" },
      { href: "/milky-way-planner", label: "Milky Way planner" },
      { href: "/blog/astronomical-events-2026", label: "Astronomical events 2026" },
      { href: "/blog/geminid-meteor-shower", label: "Geminid meteor shower: peak night and best time" },
    ],
    ctaTitle: "Plan every 2027 sky event with Solora",
    ctaDescription: "Track Moon phases, rise and set times, cloud cover and saved locations, and get alerts before the nights that matter.",
  },
  es: {
    title: "Calendario astronómico 2027: eclipses, meteoros y superlunas",
    description: "Todos los grandes eventos del cielo en 2027 con fechas y condiciones lunares: el eclipse total del 2 de agosto, lluvias de estrellas, la superluna de enero, oposiciones y solsticios.",
    excerpt: "El calendario del cielo de 2027 de un vistazo, con la interferencia de la Luna en cada lluvia de estrellas para saber qué noches merecen el viaje.",
    imageAlt: "Cielo nocturno con meteoros sobre un paisaje oscuro",
    sections: [
      { heading: "¿Cuáles son los grandes eventos astronómicos de 2027?", paragraphs: [
        "El gran evento de 2027 es el eclipse total de Sol del 2 de agosto, total en el Estrecho de Gibraltar, el sur de España, el norte de África y Egipto. Los otros destacados son las Cuadrántidas a principios de enero con cielo oscuro, la luna llena más cercana del año el 22 de enero y las oposiciones de Júpiter (11 de febrero), Marte (19 de febrero) y Saturno (18 de octubre).",
        "2027 es un año tranquilo en eclipses de Luna: los tres (20 de febrero, 18 de julio y 17 de agosto) son penumbrales y solo oscurecen ligeramente la Luna. También es un año difícil para Perseidas, Leónidas y Gemínidas, porque la Luna estará brillante en sus noches de máximo.",
      ] },
      { heading: "Calendario astronómico 2027", paragraphs: [
        "Fechas para Europa. Los máximos de las lluvias de estrellas pueden variar unas horas; la nota sobre la Luna indica cuánta luz lunar compite con los meteoros débiles en la noche del máximo.",
      ], table: { caption: "Principales eventos del cielo en 2027", headers: ["Fecha", "Evento", "Nota de planificación"], rows: calendarRowsEs } },
      { heading: "Las mejores noches de lluvias de estrellas en 2027", paragraphs: [
        "Con una Luna muy fina, las Cuadrántidas del 3–4 de enero son la gran lluvia mejor situada del año, aunque exigen noches de invierno despejadas y su máximo es breve. Las Eta Acuáridas coinciden con la luna nueva de principios de mayo, pero su radiante sale tarde desde España. En las Perseidas, la Luna estará iluminada en torno a un 84 % el 12–13 de agosto, pero se pone después de medianoche y deja oscuras las horas previas al alba. Las Gemínidas, normalmente la lluvia más intensa, coinciden con la luna llena del 13 de diciembre: solo se verán los meteoros brillantes.",
      ] },
      { heading: "Superlunas en 2027", paragraphs: [
        "La luna llena del 22 de enero de 2027 es la más cercana del año, a unos 357.600 km de la Tierra según el cálculo de Solora. Es la única luna llena de 2027 que cumple la definición habitual de superluna; las siguientes se alejan progresivamente hasta julio y agosto. Para fotografía de paisaje, el mejor momento es la salida de la Luna la tarde del 21 o del 22 de enero, cuando está baja y se puede encuadrar con un primer plano.",
      ] },
      { heading: "Cómo convertir el calendario en un plan", paragraphs: [
        "Un calendario te dice cuándo; un plan te dice dónde y si merece la pena. Guarda tus ubicaciones candidatas en Solora, revisa la fase lunar, la salida y puesta de la Luna y la previsión de nubes para cada fecha, y decide unos días antes en lugar de esa misma noche.",
      ], bullets: [
        "Prioriza los eventos con poca Luna para meteoros y Vía Láctea.",
        "Usa la salida y puesta de la Luna para encontrar ventanas oscuras en noches de Luna brillante.",
        "Revisa nubosidad y transparencia 48 horas antes y de nuevo el mismo día.",
        "Ten una ubicación de reserva en otra zona meteorológica para eventos únicos como el eclipse.",
      ] },
    ],
    faqs: [
      { question: "¿Hay eclipse de Sol en 2027?", answer: "Sí, dos. Un eclipse anular el 6 de febrero de 2027, visible desde Sudamérica y el Atlántico sur, y un eclipse total el 2 de agosto de 2027, total en el sur de España, el norte de África y Egipto." },
      { question: "¿Cuándo es la superluna de 2027?", answer: "La luna llena más cercana de 2027 es el 22 de enero, a unos 357.600 km de la Tierra." },
      { question: "¿Hay eclipses de Luna en 2027?", answer: "Solo penumbrales, el 20 de febrero, el 18 de julio y el 17 de agosto de 2027. Producen un oscurecimiento sutil, difícil de notar a simple vista." },
      { question: "¿Cuál es la mejor lluvia de estrellas de 2027?", answer: "Las Cuadrántidas del 3–4 de enero tienen el cielo más oscuro de las grandes lluvias de 2027. Las Perseidas siguen mereciendo la pena antes del alba del 12–13 de agosto, tras la puesta de la Luna." },
    ],
    sources: calendarSources,
    relatedLinks: [
      { href: "/blog/total-solar-eclipse-august-2027", label: "Eclipse total del 2 de agosto de 2027 en España" },
      { href: "/moon-phase-calendar-app", label: "App de calendario lunar" },
      { href: "/milky-way-planner", label: "Planificador de la Vía Láctea" },
      { href: "/blog/astronomical-events-2026", label: "Calendario astronómico 2026" },
      { href: "/blog/geminid-meteor-shower", label: "Gemínidas: noche del máximo y mejor hora" },
    ],
    ctaTitle: "Planifica cada evento de 2027 con Solora",
    ctaDescription: "Sigue las fases lunares, la salida y puesta de la Luna, la nubosidad y tus ubicaciones guardadas, y recibe avisos antes de las noches importantes.",
  },
}
