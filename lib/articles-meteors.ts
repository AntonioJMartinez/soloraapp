import type { LocalizedBlogArticle } from "@/lib/blog-posts"

/*
 * Meteor shower guides (URL without a year, refreshed each season).
 *
 * Geminids 2026 figures:
 * - Activity, maximum (14 December 14h UT, solar longitude 262.2°), ZHR 150, radiant
 *   RA 112° / Dec +33°, V∞ 35 km/s and the 13 Dec 21h – 14 Dec 18h UT window of recent maxima
 *   come from the IMO Meteor Shower Calendar 2026 (cal2026.pdf, read 2026-11-26).
 * - Moon phase and illumination, sunset, twilight, moonset and radiant altitude for Madrid
 *   (40.4168 N, 3.7038 W) and New York City (40.7128 N, 74.0060 W) were computed with
 *   astronomy-engine 2.1.19 on 2026-11-26 (radiant precessed from J2000 to date, standard
 *   refraction, 5-minute steps).
 * Update `articleModifiedDates` when any figure changes.
 */

const geminidSources = [
  { href: "https://www.imo.net/files/meteor-shower/cal2026.pdf", label: "International Meteor Organization (IMO): Meteor Shower Calendar 2026" },
  { href: "https://science.nasa.gov/solar-system/meteors-meteorites/geminids/", label: "NASA Science: Geminids" },
  { href: "https://github.com/cosinekitty/astronomy", label: "Astronomy Engine (open-source ephemeris used for Solora's Moon, twilight and radiant calculations)" },
]

export const geminidMeteorShower: { en: LocalizedBlogArticle; es: LocalizedBlogArticle } = {
  en: {
    title: "Geminids 2026: Peak Night, Best Time and Where to Look",
    description: "The 2026 Geminids peak on the night of 13–14 December with a thin crescent Moon that sets early. Times for Madrid and New York, where to look and how to plan it.",
    excerpt: "The best meteor shower of the year peaks on the night of 13–14 December 2026, and the Moon sets early. Here is when to watch, where to look and how to plan the night.",
    imageAlt: "Meteors streaking across a dark night sky full of stars",
    sections: [
      { heading: "When do the Geminids peak in 2026?", paragraphs: [
        "Watch on the night of Sunday 13 to Monday 14 December 2026. The International Meteor Organization (IMO) puts the 2026 maximum on 14 December at about 14:00 UT, with a zenithal hourly rate (ZHR) of 150. That moment falls in daylight for Europe and the Americas, but the Geminid peak is broad: the IMO notes that ZHRs of 100 or more last roughly 10–12 hours, and that the well-observed maxima of the past two decades fell between 13 December 21:00 UT and 14 December 18:00 UT.",
        "In practice, the dark hours of 13–14 December are the best night in both Europe and North America, and the hours after midnight are better than the evening. The shower is active from 4 to 20 December according to the IMO (NASA lists 4–17 December), so the nights either side of the peak also show Geminids at lower rates.",
      ] },
      { heading: "Will the Moon interfere with the 2026 Geminids?", paragraphs: [
        "Barely. New Moon is on 9 December 2026 and first quarter on 17 December, so the peak night has a waxing crescent that is about 20% lit and low in the south-west after sunset. It sets at 21:49 in Madrid and at 8:42 pm in New York, leaving the rest of the night free of moonlight until dawn. The IMO describes the 2026 maximum as moon-free.",
        "If you can only go out on 14–15 December, the Moon is a little brighter (about 28% lit) and sets about an hour later: 22:52 in Madrid and 9:44 pm in New York.",
      ] },
      { heading: "What time should I watch the Geminids from Madrid or New York?", paragraphs: [
        "The radiant in Gemini rises around sunset at mid-northern latitudes, climbs through the evening and passes almost overhead in the early hours. The higher the radiant, the more meteors you see, so the best window starts once the Moon has set and the radiant is well above 30 degrees, and runs until astronomical dawn.",
      ], table: { caption: "Night of 13–14 December 2026 (Madrid: CET, UTC+1; New York: EST, UTC−5). Solora calculation with Astronomy Engine", headers: ["", "Madrid", "New York City"], rows: [
        ["Sunset (13 Dec)", "17:48", "4:28 pm"],
        ["Astronomical darkness begins", "19:26", "6:07 pm"],
        ["Moonset (about 20% lit)", "21:49", "8:42 pm"],
        ["Radiant above 30°", "from 22:10", "from 8:50 pm"],
        ["Radiant highest (about 82°, due south)", "03:15", "1:55 am"],
        ["Astronomical dawn begins (14 Dec)", "06:51", "5:33 am"],
        ["Best moon-free window", "about 22:00–06:45, best 01:00–06:30", "about 9:00 pm–5:30 am, best 11:00 pm–5:00 am"],
      ] } },
      { heading: "How many Geminid meteors will I see?", paragraphs: [
        "Fewer than the ZHR of 150. The ZHR is a standardised rate for a perfectly dark sky with the radiant overhead. NASA estimates about 40–50 Geminids per hour under dark skies, rising to around 120 per hour in perfect conditions. Three things decide your own count: how dark your sky is, how high the radiant is, and how much of the sky you can see.",
        "Radiant height matters a lot. With the radiant 30 degrees up you see roughly half the meteors you would see with it overhead, which is why the hours after midnight beat the early evening. Light pollution matters even more: from a city centre you may see only the brightest few. The Geminids are known for bright meteors and fireballs, so even a suburban sky shows some.",
      ] },
      { heading: "Where should I look in the sky?", paragraphs: [
        "The radiant sits in Gemini, close to the bright star Castor. In the evening it is low in the east-north-east; around 01:00–03:00 local time it is high in the south, almost overhead from Madrid and New York. Meteors appear all over the sky, not only at the radiant, so do not stare at Gemini.",
      ], bullets: [
        "Face a dark part of the sky about 40–60 degrees away from the radiant; meteors there have longer trails.",
        "Lie back on a reclining chair or mat so you can take in as much sky as possible.",
        "Give your eyes about 30 minutes to adapt to the dark, and use a red light instead of your phone screen at full brightness.",
        "No telescope or binoculars needed: they shrink your field of view.",
        "Dress for a long, cold December night: you will be still for hours.",
      ] },
      { heading: "How can I plan the Geminids night with Solora?", paragraphs: [
        "Solora puts the pieces of a meteor night in one app on iPhone, iPad and Apple Watch. These are the features to use:",
      ], bullets: [
        "Astronomical events: the Geminids appear in Solora's list of upcoming events, and you can set alerts for events so the peak does not slip by.",
        "Star tracker: search the Geminids radiant to see its direction, altitude and track through the night, on a sky map or in AR.",
        "Moon phase and Moon tracker: check illumination and moonset for your own location instead of Madrid or New York.",
        "Sky and weather forecast: compare cloud cover and visibility for the night, and check the night-sky visibility summary.",
        "Saved locations: compare a dark site and a backup site and pick the one with the clearest forecast on the day.",
      ] },
      { heading: "How do I photograph the Geminids?", paragraphs: [
        "Use a tripod and the widest, fastest lens you have, focused manually on a bright star. Frame a dark part of the sky away from the radiant, with a little foreground if you like, and shoot continuously with an intervalometer for an hour or more: most frames will be empty, and that is normal. Start from exposures of about 10–20 seconds at a wide aperture and a high ISO, check the histogram and adjust for your sky. Keep a spare battery warm in a pocket, because cold drains batteries quickly.",
      ] },
      { heading: "Why are the Geminids different from other meteor showers?", paragraphs: [
        "Most showers come from comets. The Geminids come from the asteroid 3200 Phaethon, which NASA describes as a possible dead or rock comet. They enter the atmosphere at about 35 km/s, slower than the Perseids, so their trails look longer and calmer. The IMO calls them the best and most reliable of the major annual showers observable today.",
      ] },
    ],
    faqs: [
      { question: "What is the best night to see the Geminids in 2026?", answer: "The night of Sunday 13 to Monday 14 December 2026. The IMO maximum is on 14 December around 14:00 UT, but the peak is broad, so the dark hours just before it, from late evening on the 13th until dawn on the 14th, are the best in Europe and North America." },
      { question: "What time are the Geminids best tonight?", answer: "After moonset and once the radiant is high: from about 01:00 to 06:30 in Madrid and from about 11 pm to 5 am in New York on 13–14 December 2026. You can start earlier, from about 22:00 in Madrid or 9 pm in New York, at lower rates." },
      { question: "Will the Moon affect the 2026 Geminids?", answer: "Very little. On the peak night the Moon is a waxing crescent about 20% lit that sets in the evening (21:49 in Madrid, 8:42 pm in New York), so the rest of the night is moon-free." },
      { question: "Can you see the Geminids from the southern hemisphere?", answer: "Yes, but at lower rates. According to the IMO, the radiant only appears around local midnight from the southern hemisphere, while observers at middle and northern latitudes see it from the evening onwards." },
      { question: "Can I still see Geminids on 14–15 December?", answer: "Yes. Rates fall after the maximum, but the shower stays active until about 20 December. On 14–15 December the Moon is about 28% lit and sets at 22:52 in Madrid and 9:44 pm in New York." },
    ],
    sources: geminidSources,
    relatedLinks: [
      { href: "/star-tracker-app", label: "Find meteor-shower radiants with Solora's star tracker" },
      { href: "/moon-phase-calendar-app", label: "Moon phase calendar" },
      { href: "/milky-way-planner", label: "Milky Way planner for dark-sky nights" },
      { href: "/blog/astronomical-events-2027", label: "Astronomical events calendar 2027" },
    ],
    ctaTitle: "Plan the Geminids with Solora",
    ctaDescription: "Check the Moon, the radiant and the cloud forecast for your own location, and get an alert before the peak.",
  },
  es: {
    title: "Gemínidas 2026: noche del máximo, hora y hacia dónde mirar",
    description: "Las Gemínidas de 2026 tienen su máximo la noche del 13 al 14 de diciembre, con poca Luna. Horas para Madrid y Nueva York y hacia dónde mirar.",
    excerpt: "La mejor lluvia de estrellas del año llega a su máximo la noche del 13 al 14 de diciembre de 2026 y la Luna se pone pronto. Cuándo mirar, hacia dónde y cómo planificar la noche.",
    imageAlt: "Meteoros cruzando un cielo nocturno oscuro lleno de estrellas",
    sections: [
      { heading: "¿Cuándo es el máximo de las Gemínidas en 2026?", paragraphs: [
        "La noche del domingo 13 al lunes 14 de diciembre de 2026. La Organización Internacional de Meteoros (IMO) sitúa el máximo de 2026 el 14 de diciembre hacia las 14:00 UT, con una tasa horaria cenital (THZ o ZHR) de 150. A esa hora es de día en Europa y América, pero el máximo de las Gemínidas es ancho: según la IMO, las tasas de 100 o más se mantienen unas 10–12 horas, y los máximos bien observados de las dos últimas décadas cayeron entre las 21:00 UT del 13 y las 18:00 UT del 14 de diciembre.",
        "En la práctica, las horas de oscuridad del 13 al 14 de diciembre son la mejor noche tanto en España como en Norteamérica, y la madrugada es mejor que la primera hora de la noche. La lluvia está activa del 4 al 20 de diciembre según la IMO (la NASA indica del 4 al 17), así que las noches de alrededor también dejan ver Gemínidas, aunque menos.",
      ] },
      { heading: "¿Molestará la Luna a las Gemínidas de 2026?", paragraphs: [
        "Muy poco. La Luna nueva es el 9 de diciembre de 2026 y el cuarto creciente el 17, así que la noche del máximo hay una Luna creciente iluminada en torno al 20 %, baja hacia el suroeste al anochecer. Se pone a las 21:49 en Madrid y a las 20:42 en Nueva York, y deja el resto de la noche sin luz lunar hasta el amanecer. La IMO describe el máximo de 2026 como libre de Luna.",
        "Si solo puedes salir la noche del 14 al 15, la Luna está algo más iluminada (en torno al 28 %) y se pone una hora más tarde: a las 22:52 en Madrid y a las 21:44 en Nueva York.",
      ] },
      { heading: "¿A qué hora ver las Gemínidas desde Madrid o Nueva York?", paragraphs: [
        "El radiante, en Géminis, sale hacia la puesta de Sol en latitudes medias del norte, sube durante la noche y pasa casi por el cénit de madrugada. Cuanto más alto está el radiante, más meteoros se ven, así que la mejor ventana empieza cuando la Luna se ha puesto y el radiante supera los 30 grados, y dura hasta el alba astronómica.",
      ], table: { caption: "Noche del 13 al 14 de diciembre de 2026 (Madrid: hora peninsular, UTC+1; Nueva York: UTC−5). Cálculo de Solora con Astronomy Engine", headers: ["", "Madrid", "Nueva York"], rows: [
        ["Puesta de Sol (13 dic)", "17:48", "16:28"],
        ["Empieza la noche astronómica", "19:26", "18:07"],
        ["Puesta de la Luna (≈20 % iluminada)", "21:49", "20:42"],
        ["Radiante a más de 30°", "desde las 22:10", "desde las 20:50"],
        ["Radiante en lo más alto (≈82°, al sur)", "03:15", "01:55"],
        ["Empieza el alba astronómica (14 dic)", "06:51", "05:33"],
        ["Mejor ventana sin Luna", "≈22:00–06:45; lo mejor, 01:00–06:30", "≈21:00–05:30; lo mejor, 23:00–05:00"],
      ] } },
      { heading: "¿Cuántas Gemínidas se ven por hora?", paragraphs: [
        "Menos que la THZ de 150. La THZ es una tasa estandarizada para un cielo perfectamente oscuro y con el radiante en el cénit. La NASA calcula unas 40–50 Gemínidas por hora con cielo oscuro y hasta unas 120 en condiciones perfectas. Tu cifra depende de tres cosas: lo oscuro que sea el cielo, la altura del radiante y cuánto cielo tengas despejado a la vista.",
        "La altura del radiante pesa mucho: con el radiante a 30 grados se ve más o menos la mitad que con él en el cénit, y por eso la madrugada gana a la primera hora de la noche. La contaminación lumínica pesa todavía más: desde el centro de una ciudad quizá veas solo las más brillantes. Las Gemínidas son conocidas por sus meteoros brillantes y bólidos, así que incluso desde las afueras se ven algunas.",
      ] },
      { heading: "¿Hacia dónde mirar en el cielo?", paragraphs: [
        "El radiante está en Géminis, cerca de la estrella brillante Cástor. Al principio de la noche está bajo hacia el este-noreste; entre la 01:00 y las 03:00 está alto al sur, casi en el cénit desde Madrid. Los meteoros aparecen por todo el cielo, no solo junto al radiante, así que no hace falta mirar fijamente a Géminis.",
      ], bullets: [
        "Mira a una zona oscura a unos 40–60 grados del radiante: ahí las estelas son más largas.",
        "Túmbate en una hamaca o una esterilla para abarcar la mayor parte posible del cielo.",
        "Deja unos 30 minutos para que la vista se adapte a la oscuridad y usa luz roja en lugar de la pantalla del móvil a pleno brillo.",
        "No hace falta telescopio ni prismáticos: reducen el campo de visión.",
        "Abrígate para una noche larga y fría de diciembre: vas a estar quieto varias horas.",
      ] },
      { heading: "¿Cómo planificar la noche de las Gemínidas con Solora?", paragraphs: [
        "Solora reúne en una sola app para iPhone, iPad y Apple Watch lo que necesitas para una noche de meteoros. Estas son las funciones que conviene usar:",
      ], bullets: [
        "Eventos astronómicos: las Gemínidas aparecen en la lista de próximos eventos de Solora y puedes activar avisos de eventos para no perderte el máximo.",
        "Rastreador de estrellas: busca el radiante de las Gemínidas para ver su dirección, su altura y su recorrido durante la noche, en el mapa del cielo o en realidad aumentada.",
        "Fases y rastreador de la Luna: consulta la iluminación y la hora de puesta de la Luna en tu ubicación, no en Madrid o Nueva York.",
        "Previsión del cielo y del tiempo: compara la nubosidad y la visibilidad de esa noche y revisa el resumen de visibilidad nocturna.",
        "Ubicaciones guardadas: compara un sitio oscuro y otro de reserva y elige el que tenga la previsión más despejada ese día.",
      ] },
      { heading: "¿Cómo fotografiar las Gemínidas?", paragraphs: [
        "Usa trípode y el objetivo más angular y luminoso que tengas, con el enfoque manual en una estrella brillante. Encuadra una zona oscura lejos del radiante, con algo de primer plano si quieres, y dispara de forma continua con un intervalómetro durante una hora o más: la mayoría de las fotos saldrán vacías, y es normal. Empieza con exposiciones de unos 10–20 segundos, diafragma abierto e ISO alto, revisa el histograma y ajusta según tu cielo. Lleva una batería de repuesto en un bolsillo, porque el frío las descarga rápido.",
      ] },
      { heading: "¿Qué tienen de especial las Gemínidas?", paragraphs: [
        "La mayoría de las lluvias de estrellas proceden de cometas. Las Gemínidas vienen del asteroide 3200 Faetón, que la NASA describe como un posible cometa extinto o «cometa de roca». Entran en la atmósfera a unos 35 km/s, más despacio que las Perseidas, así que sus estelas parecen más largas y tranquilas. La IMO las considera la mejor y más fiable de las grandes lluvias anuales que se pueden observar hoy.",
      ] },
    ],
    faqs: [
      { question: "¿Cuál es la mejor noche para ver las Gemínidas en 2026?", answer: "La noche del domingo 13 al lunes 14 de diciembre de 2026. El máximo de la IMO es el 14 hacia las 14:00 UT, pero es ancho, así que las horas oscuras justo antes, desde la noche del 13 hasta el amanecer del 14, son las mejores en España y en Norteamérica." },
      { question: "¿A qué hora se ven mejor las Gemínidas?", answer: "Cuando la Luna ya se ha puesto y el radiante está alto: más o menos de la 01:00 a las 06:30 en Madrid y de las 23:00 a las 05:00 en Nueva York, la noche del 13 al 14 de diciembre de 2026. Puedes empezar antes, hacia las 22:00 en Madrid, con menos meteoros." },
      { question: "¿Molestará la Luna a las Gemínidas de 2026?", answer: "Muy poco. La noche del máximo hay una Luna creciente iluminada en torno al 20 % que se pone al anochecer (a las 21:49 en Madrid), así que el resto de la noche no hay Luna." },
      { question: "¿Se ven las Gemínidas desde el hemisferio sur?", answer: "Sí, pero con menos meteoros. Según la IMO, desde el hemisferio sur el radiante solo aparece hacia la medianoche local, mientras que en latitudes medias y altas del norte se ve desde primera hora de la noche." },
      { question: "¿Se pueden ver Gemínidas la noche del 14 al 15 de diciembre?", answer: "Sí. La tasa baja después del máximo, pero la lluvia sigue activa hasta el 20 de diciembre aproximadamente. Esa noche la Luna está iluminada en torno al 28 % y se pone a las 22:52 en Madrid." },
    ],
    sources: geminidSources,
    relatedLinks: [
      { href: "/star-tracker-app", label: "Encuentra radiantes de meteoros con el rastreador de estrellas de Solora" },
      { href: "/moon-phase-calendar-app", label: "Calendario de fases lunares" },
      { href: "/milky-way-planner", label: "Planificador de Vía Láctea para noches oscuras" },
      { href: "/blog/astronomical-events-2027", label: "Calendario astronómico 2027" },
    ],
    ctaTitle: "Planifica las Gemínidas con Solora",
    ctaDescription: "Consulta la Luna, el radiante y la previsión de nubes en tu ubicación, y recibe un aviso antes del máximo.",
  },
}
