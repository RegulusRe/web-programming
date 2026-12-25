import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Sensor } from './sensor';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  sensors: Sensor[] = [
    { id: 1, name: 'Сенсор Центр', district: 'Галицький', noiseLevel: 72, status: 'active' },
    { id: 2, name: 'Сенсор Сихів', district: 'Сихівський', noiseLevel: 58, status: 'active' },
    { id: 3, name: 'Сенсор Левандівка', district: 'Залізничний', noiseLevel: 45, status: 'inactive' }
  ];

  newName = '';
  newDistrict = '';
  newNoiseLevel: number | null = null;
  formError = '';

  addSensor(): void {
    const name = this.newName.trim();
    const district = this.newDistrict.trim();
    const noiseLevel = this.newNoiseLevel;

    if (!name || !district || noiseLevel === null) {
      this.formError = 'Заповніть усі поля.';
      return;
    }

    if (noiseLevel < 0 || noiseLevel > 140) {
      this.formError = 'Рівень шуму має бути від 0 до 140 дБ.';
      return;
    }

    const nextId = Math.max(0, ...this.sensors.map(sensor => sensor.id)) + 1;
    this.sensors.push({ id: nextId, name, district, noiseLevel, status: 'active' });

    this.newName = '';
    this.newDistrict = '';
    this.newNoiseLevel = null;
    this.formError = '';
  }

  deleteSensor(id: number): void {
    this.sensors = this.sensors.filter(sensor => sensor.id !== id);
  }

  toggleStatus(id: number): void {
    const sensor = this.sensors.find(item => item.id === id);

    if (sensor) {
      sensor.status = sensor.status === 'active' ? 'inactive' : 'active';
    }
  }
}
