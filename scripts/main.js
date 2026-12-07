import { isValidSearch } from './utils/validators.js';
import { fetchCities } from './api/geocodingApi.js';
import { getWeather } from './services/weatherService.js';
import { renderMessage } from './ui/messages.js';
import { renderCityList, clearCityList } from './ui/cityList.js';
import { renderWeather } from './ui/weatherCard.js';
import { setLoading } from './ui/loader.js';
import { getHistory, addToHistory, removeFromHistory } from './services/historyService.js';
import { renderHistory } from './ui/historyList.js';

const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const query = input.value.trim();
  renderMessage('');
  clearCityList();

  if (!isValidSearch(query)) {
    renderMessage('Escribe al menos 2 caracteres.');
    return;
  }

  setLoading(true, 'Buscando...');

  try {
    const cities = await fetchCities(query);

    if (cities.length === 0) {
      renderMessage('No se encontró ninguna ciudad con ese nombre.');
      return;
    }

    renderCityList(cities, handleCitySelect);
  } catch (error) {
    renderMessage('No fue posible obtener el clima. Intenta de nuevo.');
  } finally {
    // Se ejecuta siempre: con éxito, con error o con return anticipado
    setLoading(false);
  }
});

async function handleCitySelect(city) {
  renderMessage('');
  clearCityList();
  setLoading(true, 'Cargando información del clima...');

  try {
    const weather = await getWeather(city);
    renderWeather(weather);
        refreshHistory(addToHistory(city));
  } catch (error) {
    renderMessage('No fue posible obtener el clima. Intenta de nuevo.');
  } finally {
    setLoading(false);
  }

function refreshHistory(items = getHistory()) {
  renderHistory(items, handleCitySelect, handleRemove);
}

function handleRemove(id) {
  refreshHistory(removeFromHistory(id));
}

// Al cargar la página se muestra el historial guardado
refreshHistory();

}