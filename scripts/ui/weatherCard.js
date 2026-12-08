export function renderWeather(weather) {
  const card = document.querySelector('#weather-card');
  const place = [weather.region, weather.country].filter(Boolean).join(', ');

  const beaufortText = weather.beaufort
    ? `Intensidad: ${weather.beaufort.description} (Beaufort ${weather.beaufort.level})`
    : 'Intensidad del viento no disponible';

  const lines = [
    ['h2', weather.name, 'weather__city'],
    ['p', place, 'weather__place'],
    ['p', `${weather.temperature} ${weather.unitSymbol}`, 'weather__temp'],
    ['p', weather.description, 'weather__desc'],
    ['p', `Viento: ${weather.windSpeed} km/h`, 'weather__detail'],
    ['p', beaufortText, 'weather__detail'],
    ['p', `Hora de la medición: ${weather.time}`, 'weather__detail'],
  ];

  card.replaceChildren(
    ...lines.map(([tag, text, className]) => {
      const element = document.createElement(tag);
      element.className = className;
      element.textContent = text;
      return element;
    })
  );
}