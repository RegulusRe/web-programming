'use strict';

const API_URL = 'https://6b2eb807e8db50601fe22f32.mockapi.io/api/v1/sensors';

function createParagraph(text) {
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  return paragraph;
}

function renderSensors(sensors) {
  const container = document.querySelector('#sensors-list');
  container.replaceChildren();

  sensors.forEach(sensor => {
    const card = document.createElement('article');
    card.classList.add('sensor-card', `sensor-card--${sensor.status}`);

    const title = document.createElement('h3');
    title.textContent = sensor.name;

    card.append(
      title,
      createParagraph(`Район: ${sensor.district}`),
      createParagraph(`Рівень шуму: ${sensor.noiseLevel} дБ`),
      createParagraph(`Статус: ${sensor.status}`)
    );
    container.append(card);
  });
}

function showMessage(text) {
  const message = createParagraph(text);
  message.className = 'sensors__message';
  document.querySelector('#sensors-list').replaceChildren(message);
}

async function loadSensors() {
  showMessage('Завантаження...');

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const sensors = await response.json();
    renderSensors(sensors);
  } catch (error) {
    console.error('Не вдалося завантажити сенсори:', error);
    showMessage('Не вдалося завантажити дані.');
  }
}

loadSensors();
