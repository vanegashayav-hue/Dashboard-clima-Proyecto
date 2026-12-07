import { isValidSearch } from './utils/validators.js';
import { fetchCities } from './api/geocodingApi.js';
import { renderMessage } from './ui/messages.js';
import { renderCityList, clearCityList } from './ui/cityList.js';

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

  try {
    const cities = await fetchCities(query);

    if (cities.length === 0) {
      renderMessage('No se encontró ninguna ciudad con ese nombre.');
      return;
    }

    renderCityList(cities, handleCitySelect);
  } catch (error) {
    renderMessage('No fue posible obtener el clima. Intenta de nuevo.');
  }
});

// Por ahora solo mostramos la ciudad elegida; en la etapa 3 consultará el clima
function handleCitySelect(city) {
  console.log('Ciudad elegida:', city);
}