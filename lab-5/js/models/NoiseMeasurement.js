export class NoiseMeasurement {
  constructor(value, measuredAt = new Date()) {
    this.value = value;
    this.measuredAt = measuredAt;
  }

  toString() {
    return `${this.measuredAt.toLocaleTimeString('uk-UA')} — ${this.value} дБ`;
  }
}
