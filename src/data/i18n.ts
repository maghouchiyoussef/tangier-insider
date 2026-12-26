// Languages of the site. English lives at the root (/), the others under /es/, /fr/, /pt/.
export type Lang = 'en' | 'es' | 'fr' | 'pt';
export type OtherLang = Exclude<Lang, 'en'>;
export const langs: Lang[] = ['en', 'es', 'fr', 'pt'];
export const otherLangs: OtherLang[] = ['es', 'fr', 'pt'];
export const langNames: Record<Lang, string> = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português' };
export const ogLocales: Record<Lang, string> = { en: 'en_GB', es: 'es_ES', fr: 'fr_FR', pt: 'pt_PT' };
// Content collection holding each translation (see src/content.config.ts).
export const collectionFor = { es: 'guidesEs', fr: 'guidesFr', pt: 'guidesPt' } as const;

// English guide id -> translated guide id (the URL slug in that language).
export const slugs: Record<OtherLang, Record<string, string>> = {
  es: {
    'tangier-in-one-day': 'tanger-en-un-dia',
    'ferry-tarifa-tangier': 'ferry-tarifa-tanger',
    'things-to-do-in-tangier': 'que-ver-en-tanger',
    'is-tangier-safe': 'es-seguro-tanger',
    'tangier-train-al-boraq': 'tren-al-boraq-tanger',
    'darija-for-travelers': 'darija-para-viajeros',
    'tanger-med-vs-tangier-ville': 'tanger-med-o-tanger-ville', 'tangier-to-chefchaouen':'tanger-a-chefchaouen' },
  fr: {
    'tangier-in-one-day': 'tanger-en-un-jour',
    'ferry-tarifa-tangier': 'ferry-tarifa-tanger',
    'things-to-do-in-tangier': 'que-faire-a-tanger',
    'is-tangier-safe': 'tanger-est-ce-sur',
    'tangier-train-al-boraq': 'train-al-boraq-tanger',
    'darija-for-travelers': 'darija-pour-voyageurs',
    'tanger-med-vs-tangier-ville': 'tanger-med-ou-tanger-ville', 'tangier-to-chefchaouen':'tanger-chefchaouen' },
  pt: {
    'tangier-in-one-day': 'tanger-em-um-dia',
    'ferry-tarifa-tangier': 'ferry-tarifa-tanger',
    'things-to-do-in-tangier': 'o-que-fazer-em-tanger',
    'is-tangier-safe': 'tanger-e-seguro',
    'tangier-train-al-boraq': 'comboio-al-boraq-tanger',
    'darija-for-travelers': 'darija-para-viajantes',
    'tanger-med-vs-tangier-ville': 'tanger-med-ou-tanger-ville', 'tangier-to-chefchaouen':'tanger-chefchaouen' },
};
export const esSlug = slugs.es;

export const navOrder = ['tangier-in-one-day', 'ferry-tarifa-tangier', 'things-to-do-in-tangier', 'is-tangier-safe', 'tangier-train-al-boraq', 'darija-for-travelers'];

export const ui = {
  en: {
    home: '/',
    nav: {
      'tangier-in-one-day': '1 day', 'ferry-tarifa-tangier': 'Ferry', 'things-to-do-in-tangier': 'Things to do',
      'is-tangier-safe': 'Safety', 'tangier-train-al-boraq': 'Train', 'darija-for-travelers': 'Darija',
    } as Record<string, string>,
    tags: {
      'tangier-in-one-day': 'Itinerary', 'things-to-do-in-tangier': 'Sights', 'ferry-tarifa-tangier': 'Getting here',
      'tanger-med-vs-tangier-ville': 'Getting here', 'tangier-train-al-boraq': 'Getting around',
      'is-tangier-safe': 'Practical', 'darija-for-travelers': 'Language', 'tangier-to-chefchaouen': 'Day trips',
    } as Record<string, string>,
    guideKicker: 'Tangier Insider guide',
    lastChecked: 'Last checked',
    byLocal: 'Written by a Tangier local',
    dontMiss: "Don't miss",
    readGuide: 'Read the guide',
    planDay: 'Plan your day',
    introKicker: 'Tangier, Morocco',
    introTitle: 'Tangier, explained by someone who lives here',
    introText: 'Honest, practical advice to cross the Strait, explore the medina and enjoy the city like a local.',
    trustTitle: 'Why trust this guide?',
    trustText: 'Tangier Insider is written by a Tangier local, not by a travel agency or a ferry company. Prices and schedules change often, so every guide shows the date it was last checked. We link to official websites where we can, so you can confirm before you go.',
    footer: 'Independent travel guide written by a Tangier local. Not affiliated with any ferry company or government office. Always confirm prices and schedules on official websites.',
    weatherCredit: 'Weather data',
    about: 'About', contact: 'Contact', privacy: 'Privacy', terms: 'Terms',
    dateLocale: 'en-GB',
    homeTitle: 'Tangier Insider: honest Tangier travel guide by a local',
    homeDescription: 'Practical Tangier travel advice from someone who lives here: the Tarifa ferry, what to see, safety, prices and the Darija words you actually need.',
    menuLabel: 'Main',
    slideOf: 'of', showSlide: 'Show slide', featured: 'Featured guides',
  },
  es: {
    home: '/es/',
    nav: {
      'tangier-in-one-day': '1 día', 'ferry-tarifa-tangier': 'Ferry', 'things-to-do-in-tangier': 'Qué ver',
      'is-tangier-safe': 'Seguridad', 'tangier-train-al-boraq': 'Tren', 'darija-for-travelers': 'Darija',
    } as Record<string, string>,
    tags: {
      'tangier-in-one-day': 'Itinerario', 'things-to-do-in-tangier': 'Qué ver', 'ferry-tarifa-tangier': 'Cómo llegar',
      'tanger-med-vs-tangier-ville': 'Cómo llegar', 'tangier-train-al-boraq': 'Moverse',
      'is-tangier-safe': 'Consejos', 'darija-for-travelers': 'Idioma', 'tangier-to-chefchaouen': 'Excursiones',
    } as Record<string, string>,
    guideKicker: 'Guía de Tangier Insider',
    lastChecked: 'Última revisión',
    byLocal: 'Escrito por un tangerino',
    dontMiss: 'Imprescindibles',
    readGuide: 'Leer la guía',
    planDay: 'Planifica tu día',
    introKicker: 'Tánger, Marruecos',
    introTitle: 'Tánger, contado por alguien que vive aquí',
    introText: 'Consejos honestos y prácticos para cruzar el Estrecho, recorrer la medina y disfrutar de la ciudad como un local.',
    trustTitle: '¿Por qué fiarse de esta guía?',
    trustText: 'Tangier Insider lo escribe un tangerino, no una agencia de viajes ni una naviera. Los precios y horarios cambian a menudo, así que cada guía indica la fecha de la última revisión. Siempre que podemos enlazamos a las webs oficiales, para que lo confirmes antes de ir.',
    footer: 'Guía de viaje independiente escrita por un tangerino. Sin relación con ninguna naviera ni organismo oficial. Confirma siempre precios y horarios en las webs oficiales.',
    weatherCredit: 'Datos meteorológicos',
    about: 'Sobre nosotros', contact: 'Contacto', privacy: 'Privacidad', terms: 'Condiciones',
    dateLocale: 'es-ES',
    homeTitle: 'Tangier Insider: guía honesta de Tánger escrita por un local',
    homeDescription: 'Consejos prácticos para visitar Tánger de alguien que vive aquí: el ferry desde Tarifa, qué ver, seguridad, precios y las palabras de darija que de verdad necesitas.',
    menuLabel: 'Menú principal',
    slideOf: 'de', showSlide: 'Ver diapositiva', featured: 'Guías destacadas',
  },
  fr: {
    home: '/fr/',
    nav: {
      'tangier-in-one-day': '1 jour', 'ferry-tarifa-tangier': 'Ferry', 'things-to-do-in-tangier': 'À voir',
      'is-tangier-safe': 'Sécurité', 'tangier-train-al-boraq': 'Train', 'darija-for-travelers': 'Darija',
    } as Record<string, string>,
    tags: {
      'tangier-in-one-day': 'Itinéraire', 'things-to-do-in-tangier': 'À voir', 'ferry-tarifa-tangier': 'Venir',
      'tanger-med-vs-tangier-ville': 'Venir', 'tangier-train-al-boraq': 'Se déplacer',
      'is-tangier-safe': 'Conseils', 'darija-for-travelers': 'Langue', 'tangier-to-chefchaouen': 'Excursions',
    } as Record<string, string>,
    guideKicker: 'Guide Tangier Insider',
    lastChecked: 'Dernière vérification',
    byLocal: 'Écrit par un Tangérois',
    dontMiss: 'À ne pas manquer',
    readGuide: 'Lire le guide',
    planDay: 'Organiser ma journée',
    introKicker: 'Tanger, Maroc',
    introTitle: "Tanger, racontée par quelqu'un qui y vit",
    introText: "Des conseils honnêtes et pratiques pour traverser le détroit, explorer la médina et profiter de la ville comme un local.",
    trustTitle: 'Pourquoi faire confiance à ce guide ?',
    trustText: "Tangier Insider est écrit par un Tangérois, pas par une agence de voyages ni une compagnie maritime. Les prix et les horaires changent souvent : chaque guide indique la date de la dernière vérification. Quand c'est possible, nous renvoyons vers les sites officiels pour que vous puissiez confirmer avant de partir.",
    footer: "Guide de voyage indépendant écrit par un Tangérois. Aucun lien avec une compagnie maritime ou un organisme officiel. Vérifiez toujours les prix et les horaires sur les sites officiels.",
    weatherCredit: 'Données météo',
    about: 'À propos', contact: 'Contact', privacy: 'Confidentialité', terms: 'Conditions',
    dateLocale: 'fr-FR',
    homeTitle: 'Tangier Insider : guide honnête de Tanger écrit par un local',
    homeDescription: "Conseils pratiques pour visiter Tanger par quelqu'un qui y vit : le ferry depuis Tarifa, que voir, la sécurité, les prix et les mots de darija vraiment utiles.",
    menuLabel: 'Menu principal',
    slideOf: 'sur', showSlide: 'Voir la diapositive', featured: 'Guides à la une',
  },
  pt: {
    home: '/pt/',
    nav: {
      'tangier-in-one-day': '1 dia', 'ferry-tarifa-tangier': 'Ferry', 'things-to-do-in-tangier': 'O que ver',
      'is-tangier-safe': 'Segurança', 'tangier-train-al-boraq': 'Comboio', 'darija-for-travelers': 'Darija',
    } as Record<string, string>,
    tags: {
      'tangier-in-one-day': 'Roteiro', 'things-to-do-in-tangier': 'O que ver', 'ferry-tarifa-tangier': 'Como chegar',
      'tanger-med-vs-tangier-ville': 'Como chegar', 'tangier-train-al-boraq': 'Deslocações',
      'is-tangier-safe': 'Dicas', 'darija-for-travelers': 'Língua', 'tangier-to-chefchaouen': 'Excursões',
    } as Record<string, string>,
    guideKicker: 'Guia Tangier Insider',
    lastChecked: 'Última verificação',
    byLocal: 'Escrito por um tangerino',
    dontMiss: 'Imperdíveis',
    readGuide: 'Ler o guia',
    planDay: 'Planear o meu dia',
    introKicker: 'Tânger, Marrocos',
    introTitle: 'Tânger, contada por quem lá vive',
    introText: 'Conselhos honestos e práticos para atravessar o Estreito, explorar a medina e aproveitar a cidade como um local.',
    trustTitle: 'Porquê confiar neste guia?',
    trustText: 'O Tangier Insider é escrito por um tangerino, não por uma agência de viagens nem por uma companhia de ferries. Os preços e horários mudam com frequência, por isso cada guia mostra a data da última verificação. Sempre que possível, indicamos a ligação para os sites oficiais, para confirmar antes de ir.',
    footer: 'Guia de viagem independente escrito por um tangerino. Sem ligação a nenhuma companhia de ferries nem entidade oficial. Confirme sempre preços e horários nos sites oficiais.',
    weatherCredit: 'Dados meteorológicos',
    about: 'Sobre', contact: 'Contacto', privacy: 'Privacidade', terms: 'Termos',
    dateLocale: 'pt-PT',
    homeTitle: 'Tangier Insider: guia honesto de Tânger escrito por um local',
    homeDescription: 'Conselhos práticos para visitar Tânger de quem lá vive: o ferry desde Tarifa, o que ver, segurança, preços e as palavras de darija que realmente precisa.',
    menuLabel: 'Menu principal',
    slideOf: 'de', showSlide: 'Ver diapositivo', featured: 'Guias em destaque',
  },
};
