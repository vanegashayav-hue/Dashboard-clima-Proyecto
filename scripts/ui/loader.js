export function setLoading(isLoading, text = 'Cargando...') {
  const loader = document.querySelector('#loading');
  const button = document.querySelector('#search-button');

  loader.textContent = text;
  loader.hidden = !isLoading;
  button.disabled = isLoading;
}