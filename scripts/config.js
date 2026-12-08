export const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
export const MIN_SEARCH_LENGTH = 2;
export const MAX_RESULTS = 10;

export const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
export const UNKNOWN_WEATHER = 'Condición desconocida';

export const WEATHER_CODES = {
  0: 'Cielo despejado',
  1: 'Mayormente despejado',
  2: 'Parcialmente nublado',
  3: 'Nublado',
  45: 'Niebla', 48: 'Niebla',
  51: 'Llovizna ligera', 53: 'Llovizna moderada', 55: 'Llovizna intensa',
  56: 'Llovizna helada ligera', 57: 'Llovizna helada intensa',
  61: 'Lluvia ligera', 63: 'Lluvia moderada', 65: 'Lluvia fuerte',
  66: 'Lluvia helada ligera', 67: 'Lluvia helada fuerte',
  71: 'Nevada ligera', 73: 'Nevada moderada', 75: 'Nevada fuerte',
  77: 'Granos de nieve',
  80: 'Chubascos ligeros', 81: 'Chubascos moderados', 82: 'Chubascos violentos',
  85: 'Chubascos de nieve ligeros', 86: 'Chubascos de nieve fuertes',
  95: 'Tormenta eléctrica',
  96: 'Tormenta eléctrica con granizo ligero', 99: 'Tormenta eléctrica con granizo fuerte',
};

export const HISTORY_KEY = 'weather-history';
export const MAX_HISTORY = 5;

export const UNIT_KEY = 'weather-unit';
export const DEFAULT_UNIT = 'celsius';
export const UNITS = { celsius: '°C', fahrenheit: '°F' };

// Cada nivel indica la velocidad máxima (km/h) que abarca
// La posición en el arreglo es el grado Beaufort (0 a 12)
export const BEAUFORT_SCALE = [
  { max: 0, description: 'Calma' },
  { max: 5, description: 'Ventolina' },
  { max: 11, description: 'Brisa muy débil' },
  { max: 19, description: 'Brisa ligera' },
  { max: 28, description: 'Brisa moderada' },
  { max: 38, description: 'Brisa fresca' },
  { max: 49, description: 'Brisa fuerte' },
  { max: 61, description: 'Viento fuerte' },
  { max: 74, description: 'Temporal' },
  { max: 88, description: 'Temporal fuerte' },
  { max: 102, description: 'Temporal duro' },
  { max: 117, description: 'Temporal muy duro' },
  { max: Infinity, description: 'Huracán' },
];