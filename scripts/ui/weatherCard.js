export function renderWeather(weather) {
  const card = document.querySelector('#weather-card');
  const place = [weather.region, weather.country].filter(Boolean).join(', ');

  const beaufortText = weather.beaufort
    ? `Intensidad: ${weather.beaufort.description} (Beaufort ${weather.beaufort.level})`
    : 'Intensidad del viento no disponible';

  const lines = [
    ['h2', weather.name],
    ['p', place],
    ['p', `${weather.temperature} ${weather.unitSymbol}`],
    ['p', weather.description],
    ['p', `Viento: ${weather.windSpeed} km/h`],
    ['p', beaufortText],
    ['p', `Hora de la medición: ${weather.time}`],
  ];

  card.replaceChildren(
    ...lines.map(([tag, text]) => {
      const element = document.createElement(tag);
      element.textContent = text;
      return element;
    })
  );
}