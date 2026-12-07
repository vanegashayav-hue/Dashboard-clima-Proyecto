import { WEATHER_CODES, UNKNOWN_WEATHER } from '../config.js';
import { fetchCurrentWeather } from '../api/weatherApi.js';

export function describeWeather(code) {
  return WEATHER_CODES[code] ?? UNKNOWN_WEATHER;
}

export async function getWeather(city) {
  const data = await fetchCurrentWeather(city.latitude, city.longitude);
  const { current } = data;

  return {
    name: city.name,
    region: city.admin1,
    country: city.country,
    temperature: Math.round(current.temperature_2m),
    windSpeed: current.wind_speed_10m,
    description: describeWeather(current.weather_code),
    // current.time llega como "2026-12-06T20:00": nos quedamos con la hora
    time: current.time.split('T')[1],
  };
}