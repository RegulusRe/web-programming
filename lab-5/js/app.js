import { sensorsData } from './data/sensorsData.js';
import { NoiseSensor } from './models/NoiseSensor.js';
import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';
import { renderSensorCard, renderSummary } from './view.js';
import { runExperiments } from './experiments.js';

const system = new MonitoringSystem();
sensorsData
  .map(data => NoiseSensor.fromObject(data))
  .forEach(sensor => system.addSensor(sensor));

const list = document.querySelector('.sensor-list');
const summary = document.querySelector('.sensor-summary');

function render() {
  renderSummary(summary, system);
  list.replaceChildren(...system.sensors.map(sensor => renderSensorCard(sensor, measure)));
}

function measure(id) {
  const value = 40 + Math.floor(Math.random() * 56);
  system.findSensorById(id).addMeasurement(new NoiseMeasurement(value));
  render();
}

render();
runExperiments(system);
