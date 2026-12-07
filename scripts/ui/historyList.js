export function renderHistory(items, onSelect, onRemove) {
  const list = document.querySelector('#history-list');
  list.replaceChildren();

  if (items.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'Aún no hay búsquedas.';
    list.appendChild(empty);
    return;
  }

  items.forEach((city) => {
    const item = document.createElement('li');

    const select = document.createElement('button');
    select.type = 'button';
    select.textContent = [city.name, city.country].filter(Boolean).join(', ');
    select.addEventListener('click', () => onSelect(city));

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Eliminar';
    remove.addEventListener('click', () => onRemove(city.id));

    item.append(select, remove);
    list.appendChild(item);
  });
}