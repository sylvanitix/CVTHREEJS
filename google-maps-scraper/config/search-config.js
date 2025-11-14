/**
 * Configuration des recherches Google Maps pour la Suisse allemande
 */

export const businessTypes = [
  { name: 'Garage', query: 'garage auto' },
  { name: 'Hotel', query: 'hôtel' },
  { name: 'Camping', query: 'camping' },
  { name: 'Concession_Auto', query: 'concessionnaire automobile' },
  { name: 'Concession_Moto', query: 'concessionnaire moto' }
];

// Cantons de Suisse allemande avec leurs villes principales
export const swissGermanCantons = [
  {
    name: 'Zurich',
    cities: ['Zürich', 'Winterthur', 'Uster', 'Dübendorf']
  },
  {
    name: 'Bern',
    cities: ['Bern', 'Thun', 'Biel/Bienne', 'Burgdorf']
  },
  {
    name: 'Luzern',
    cities: ['Luzern', 'Emmen', 'Kriens', 'Horw']
  },
  {
    name: 'Uri',
    cities: ['Altdorf', 'Schattdorf', 'Andermatt']
  },
  {
    name: 'Schwyz',
    cities: ['Schwyz', 'Einsiedeln', 'Freienbach', 'Küssnacht']
  },
  {
    name: 'Obwalden',
    cities: ['Sarnen', 'Alpnach', 'Engelberg']
  },
  {
    name: 'Nidwalden',
    cities: ['Stans', 'Hergiswil', 'Buochs']
  },
  {
    name: 'Glarus',
    cities: ['Glarus', 'Näfels']
  },
  {
    name: 'Zug',
    cities: ['Zug', 'Baar', 'Cham', 'Risch-Rotkreuz']
  },
  {
    name: 'Solothurn',
    cities: ['Solothurn', 'Olten', 'Grenchen']
  },
  {
    name: 'Basel-Stadt',
    cities: ['Basel', 'Riehen']
  },
  {
    name: 'Basel-Landschaft',
    cities: ['Liestal', 'Allschwil', 'Reinach', 'Muttenz']
  },
  {
    name: 'Schaffhausen',
    cities: ['Schaffhausen', 'Neuhausen am Rheinfall']
  },
  {
    name: 'Appenzell Ausserrhoden',
    cities: ['Herisau', 'Heiden', 'Speicher']
  },
  {
    name: 'Appenzell Innerrhoden',
    cities: ['Appenzell', 'Gonten']
  },
  {
    name: 'St. Gallen',
    cities: ['St. Gallen', 'Rapperswil-Jona', 'Wil', 'Gossau']
  },
  {
    name: 'Graubünden',
    cities: ['Chur', 'Davos', 'St. Moritz', 'Arosa']
  },
  {
    name: 'Aargau',
    cities: ['Aarau', 'Baden', 'Wettingen', 'Rheinfelden']
  },
  {
    name: 'Thurgau',
    cities: ['Frauenfeld', 'Kreuzlingen', 'Arbon', 'Amriswil']
  }
];

export default {
  businessTypes,
  swissGermanCantons
};
