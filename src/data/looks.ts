// Colour and 3-photo collage used in each guide's header (and on the home slider).
// Photos are file names in public/images (without .webp). Keep them small in the
// layout so phone photos never get blown up and look blurry.
export type Look = { color: string; photos: [string, string, string] };

export const looks: Record<string, Look> = {
  'tangier-in-one-day': { color: '#c98a1b', photos: ['merkala-seafront-sunset', 'tangier-kasbah-walls-port-view', 'tanja-marina-bay'] },
  'things-to-do-in-tangier': { color: '#b4532a', photos: ['tangier-kasbah-walls-port-view', 'cap-spartel-lighthouse-garden', 'cafe-hafa-sign-1921'] },
  'ferry-tarifa-tangier': { color: '#0f5c6e', photos: ['tangier-ville-port-view', 'tangier-bay-port-beach', 'tangier-old-buildings-near-port'] },
  'tanger-med-vs-tangier-ville': { color: '#24467a', photos: ['tanger-med-passenger-terminal', 'bab-el-bahr-port-view', 'tangier-ville-port-view'] },
  'tangier-train-al-boraq': { color: '#5b2a4a', photos: ['tangier-ville-train-station', 'tangier-ville-station-area', 'tangier-new-town-street'] },
  'is-tangier-safe': { color: '#1b3340', photos: ['tangier-medina-street', 'petit-socco-night', 'tangier-medina-rooftops'] },
  'tangier-to-chefchaouen': { color: '#2b5fa8', photos: ['chefchaouen-blue-lane-blankets', 'chefchaouen-blue-stairs-tiles', 'chefchaouen-town-view'] },
  'darija-for-travelers': { color: '#2f6b4f', photos: ['moroccan-mint-tea', 'petit-socco-night', 'cafe-hafa-sign-1921'] },
  'ibn-battuta-museum-tangier': { color: '#7a4a1f', photos: ['tangier-kasbah-walls-port-view', 'tangier-medina-rooftops', 'bab-el-bahr-port-view'] },
  'caves-of-hercules': { color: '#6b4e2e', photos: ['cap-spartel-coast', 'merkala-seafront-sunset', 'cap-spartel-lighthouse'] },
  'cap-spartel-lighthouse': { color: '#1f5f73', photos: ['cap-spartel-lighthouse', 'cap-spartel-lighthouse-garden', 'cap-spartel-coast'] },
  'borj-dar-el-baroud': { color: '#5a3d2b', photos: ['bab-el-bahr-port-view', 'tangier-old-buildings-near-port', 'tangier-ville-port-view'] },
  'grand-socco-petit-socco': { color: '#8a3b2a', photos: ['petit-socco-night', 'tangier-medina-street', 'tangier-old-buildings-near-port'] },
  'tangier-medina-guide': { color: '#1e4d5c', photos: ['tangier-medina-street', 'tangier-medina-rooftops', 'petit-socco-night'] },
  'tangier-airport-to-city': { color: '#2d4a6e', photos: ['tangier-new-town-street', 'tangier-ville-station-area', 'tangier-corniche-beach'] },
  'where-to-stay-in-tangier': { color: '#3d5a3a', photos: ['tangier-medina-rooftops', 'tanja-marina-bay', 'tangier-corniche-beach'] },
  'food-in-tangier': { color: '#9a5b1c', photos: ['moroccan-mint-tea', 'petit-socco-night', 'cafe-hafa-sign-1921'] },
  'tangier-during-ramadan': { color: '#3a2d5c', photos: ['petit-socco-night', 'merkala-seafront-sunset', 'moroccan-mint-tea'] },
  'villa-harris-museum': { color: '#1f4f7a', photos: ['villa-harris-museum', 'villa-harris-entrance', 'villa-harris-white-walls'] },
  'money-in-tangier': { color: '#2f5e3f', photos: ['tangier-new-town-street', 'tangier-medina-street', 'moroccan-mint-tea'] },
};

export const fallbackLook: Look = { color: '#1b3340', photos: ['tangier-kasbah-walls-port-view', 'tangier-medina-rooftops', 'merkala-seafront-sunset'] };
