import { FORECAST_URL } from '../config.js';

export async function fetchCurrentWeather(latitude, longitude, unit) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,wind_speed_10m,weather_code',
    temperature_unit: unit,
    // "auto" hace que la hora venga en la zona horaria de la ciudad, no la tuya
    timezone: 'auto',
  });

  const response = await fetch(`${FORECAST_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }

  return response.json();
}
