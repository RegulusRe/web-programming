const statusLabels = {
  normal: 'Норма',
  warning: 'Попередження',
  critical: 'Критичний'
};

function createParagraph(text, className) {
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  if (className) {
    paragraph.className = className;
  }
  return paragraph;
}

export function renderSensorCard(sensor, onMeasure) {
  const status = sensor.getStatus();

  const card = document.createElement('article');
  card.classList.add('sensor-card', status);

  const title = document.createElement('h3');
  title.textContent = sensor.id;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button sensor-card__button';
  button.textContent = 'Нове вимірювання';
  button.addEventListener('click', () => onMeasure(sensor.id));

  card.append(
    title,
    createParagraph(`Район: ${sensor.district}`),
    createParagraph(`Адреса: ${sensor.location}`),
    createParagraph(`${sensor.noiseLevel} дБ`, 'sensor-card__level'),
    createParagraph(`Статус: ${statusLabels[status]} (${status})`),
    createParagraph(`Вимірювань за сеанс: ${sensor.measurements.length}`),
    button
  );
  return card;
}

export function renderSummary(container, system) {
  const average = system.getAverageNoiseLevel();
  const rows = [
    `Датчиків: ${system.sensors.length}`,
    `Критичних: ${system.getCriticalSensors().length}`,
    `Середній рівень: ${average === null ? 'немає даних' : average.toFixed(2) + ' дБ'}`
  ];

  container.replaceChildren(...rows.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}
