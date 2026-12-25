import { NoiseSensor } from './models/NoiseSensor.js';
import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { MobileNoiseSensor } from './models/MobileNoiseSensor.js';

export function runExperiments(system) {
  console.group('Акустична варта — перевірка класів');

  const sensorA = new NoiseSensor('A', 'Галицький', 'пл. Ринок', 50);
  const sensorB = new NoiseSensor('B', 'Галицький', 'вул. Личаківська', 60);
  sensorA.updateNoiseLevel(90);
  console.log('Незалежний стан:', sensorA.noiseLevel, sensorB.noiseLevel);

  console.log('Спільний метод у prototype:', sensorA.getStatus === sensorB.getStatus);
  console.log('noiseLevel — власна властивість:', Object.hasOwn(sensorA, 'noiseLevel'));
  console.log('getStatus — власна властивість:', Object.hasOwn(sensorA, 'getStatus'));

  sensorB.addMeasurement(new NoiseMeasurement(74));
  console.log('Після вимірювання:', sensorB.noiseLevel, sensorB.getStatus(), String(sensorB.measurements[0]));

  const mobile = new MobileNoiseSensor('MNS-01', 'Сихівський', 'просп. Червоної Калини', 66, 15);
  console.log('Наслідування:', mobile instanceof NoiseSensor, mobile.getStatus(), mobile.needsCharging());

  console.log('Пошук NS-02:', system.findSensorById('NS-02'));
  console.log('Пошук неіснуючого:', system.findSensorById('NS-99'));
  console.log('Галицький район:', system.getSensorsByDistrict('Галицький'));
  console.log('Критичні:', system.getCriticalSensors().map(sensor => sensor.id));
  console.log('Середній рівень:', system.getAverageNoiseLevel().toFixed(2));

  try {
    system.addSensor(new NoiseSensor('NS-01', 'Галицький', 'дубль', 40));
  } catch (error) {
    console.log('Дубль відхилено:', error.message);
  }

  try {
    sensorA.updateNoiseLevel(-5);
  } catch (error) {
    console.log('Некоректний рівень відхилено:', error.message, '| стан:', sensorA.noiseLevel);
  }

  console.groupEnd();
}
