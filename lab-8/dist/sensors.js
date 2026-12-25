"use strict";
const API_URL = 'https://6b2eb807e8db50601fe22f32.mockapi.io/api/v1/sensors';
function createParagraph(text) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
}
function renderSensors(sensors) {
    const container = document.querySelector('#sensors-list');
    if (!container) {
        return;
    }
    container.replaceChildren();
    sensors.forEach(sensor => {
        const card = document.createElement('div');
        card.className = `sensor-card sensor-card--${sensor.status}`;
        const title = document.createElement('h3');
        title.textContent = sensor.name;
        card.append(title, createParagraph(`Район: ${sensor.district}`), createParagraph(`Рівень шуму: ${sensor.noiseLevel} дБ`), createParagraph(`Статус: ${sensor.status}`));
        container.append(card);
    });
}
async function loadSensors() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Не вдалося завантажити сенсори: HTTP ${response.status}`);
        }
        const sensors = await response.json();
        renderSensors(sensors);
    }
    catch (error) {
        console.error('Помилка:', error);
        const message = createParagraph('Не вдалося завантажити дані.');
        message.className = 'sensors__message';
        document.querySelector('#sensors-list')?.replaceChildren(message);
    }
}
loadSensors();
