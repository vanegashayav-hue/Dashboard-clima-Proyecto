import { GEOCODING_URL, MAX_RESULTS } from '../config.js';

export async function fetchCities(name) {
  const params = new URLSearchParams({
    name,
    count: MAX_RESULTS,
    language: 'es',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }

  const data = await response.json();

  // Si no hay coincidencias, la API omite la propiedad "results"
  return data.results ?? [];
}