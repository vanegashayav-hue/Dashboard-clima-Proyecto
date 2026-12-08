import { WEATHER_CODES, UNKNOWN_WEATHER, UNITS } from '../config.js';
import { fetchCurrentWeather } from '../api/weatherApi.js';
import { getBeaufort } from '../utils/beaufort.js';

export function describeWeather(code) {
  return WEATHER_CODES[code] ?? UNKNOWN_WEATHER;
}

export async function getWeather(city, unit) {
  const data = await fetchCurrentWeather(city.latitude, city.longitude, unit);
  const { current } = data;

  return {
    name: city.name,
    region: city.admin1,
    country: city.country,
    temperature: Math.round(current.temperature_2m),
    unitSymbol: UNITS[unit],
    windSpeed: current.wind_speed_10m,
    beaufort: getBeaufort(current.wind_speed_10m),
    description: describeWeather(current.weather_code),
    // current.time llega como "2026-12-08T15:45": nos quedamos con la hora
    time: current.time.split('T')[1],
  };
}