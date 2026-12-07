export function clearCityList() {
  document.querySelector('#city-list').innerHTML = '';
}

export function renderCityList(cities, onSelect) {
  const list = document.querySelector('#city-list');
  clearCityList();

  cities.forEach((city) => {
    const item = document.createElement('li');
    const button = document.createElement('button');

    button.type = 'button';
    button.textContent = [city.name, city.admin1, city.country]
      .filter(Boolean)
      .join(', ');
    button.addEventListener('click', () => onSelect(city));

    item.appendChild(button);
    list.appendChild(item);
  });
}