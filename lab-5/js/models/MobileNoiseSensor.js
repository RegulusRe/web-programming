import { NoiseSensor } from './NoiseSensor.js';

const LOW_BATTERY = 20;

export class MobileNoiseSensor extends NoiseSensor {
  constructor(id, district, location, noiseLevel, batteryLevel) {
    super(id, district, location, noiseLevel);
    this.batteryLevel = batteryLevel;
  }

  needsCharging() {
    return this.batteryLevel < LOW_BATTERY;
  }
}
