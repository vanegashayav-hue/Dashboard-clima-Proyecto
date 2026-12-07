import { HISTORY_KEY, MAX_HISTORY } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

// Descarta datos que no tengan la forma esperada (por ejemplo, editados a mano)
function isValidEntry(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.name === 'string' &&
    Number.isFinite(item.latitude) &&
    Number.isFinite(item.longitude)
  );
}

export function getHistory() {
  const data = readJSON(HISTORY_KEY, []);
  return Array.isArray(data) ? data.filter(isValidEntry) : [];
}

export function addToHistory(city) {
  const entry = {
    id: city.id,
    name: city.name,
    admin1: city.admin1,
    country: city.country,
    latitude: city.latitude,
    longitude: city.longitude,
  };

  // Se quita la ciudad si ya estaba, y se pone de primera
  const updated = [entry, ...getHistory().filter((item) => item.id !== entry.id)]
    .slice(0, MAX_HISTORY);

  writeJSON(HISTORY_KEY, updated);
  return updated;
}

export function removeFromHistory(id) {
  const updated = getHistory().filter((item) => item.id !== id);
  writeJSON(HISTORY_KEY, updated);
  return updated;
}