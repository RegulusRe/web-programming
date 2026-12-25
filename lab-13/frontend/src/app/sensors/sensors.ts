import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Sensor, SensorInput, SensorQuery, SensorSummary } from '../models/sensor';
import { SensorApi } from '../services/sensor-api';

const emptyForm = (): SensorInput => ({
  name: '',
  location: '',
  status: 'active',
  batteryLevel: 100,
  noiseLevel: 40,
  isOnline: true
});

@Component({
  selector: 'app-sensors',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './sensors.html',
  styleUrl: './sensors.css'
})
export class Sensors implements OnInit {
  private readonly api = inject(SensorApi);

  readonly sensors = signal<Sensor[]>([]);
  readonly total = signal(0);
  readonly summary = signal<SensorSummary | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly formError = signal('');
  readonly editingId = signal<string | null>(null);

  form = emptyForm();
  query: SensorQuery = { search: '', status: '', sort: 'createdAt' };

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set('');

    forkJoin({
      page: this.api.search(this.query),
      summary: this.api.summary()
    }).subscribe({
      next: ({ page, summary }) => {
        this.sensors.set(page.data);
        this.total.set(page.pagination.total);
        this.summary.set(summary);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.loading.set(false);
        this.showError(error);
      }
    });
  }

  save(ngForm: NgForm): void {
    if (this.saving()) {
      return;
    }

    if (ngForm.invalid) {
      ngForm.control.markAllAsTouched();
      this.formError.set('Перевірте поля: заповніть назву й місто, заряд 0–100 %, шум 0–140 дБ.');
      return;
    }

    const id = this.editingId();
    const request = id === null
      ? this.api.create(this.form)
      : this.api.update(id, this.form);

    this.saving.set(true);
    this.error.set('');
    this.formError.set('');

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.cancel(ngForm);
        this.load();
      },
      error: (error: HttpErrorResponse) => {
        this.saving.set(false);
        this.showError(error);
      }
    });
  }

  edit(sensor: Sensor): void {
    this.editingId.set(sensor._id);
    this.formError.set('');
    this.form = {
      name: sensor.name,
      location: sensor.location,
      status: sensor.status,
      batteryLevel: sensor.batteryLevel,
      noiseLevel: sensor.noiseLevel,
      isOnline: sensor.isOnline
    };
  }

  cancel(ngForm: NgForm): void {
    this.editingId.set(null);
    this.formError.set('');
    this.form = emptyForm();
    ngForm.resetForm(this.form);
  }

  remove(sensor: Sensor): void {
    if (!confirm(`Видалити датчик «${sensor.name}»?`)) {
      return;
    }

    this.api.remove(sensor._id).subscribe({
      next: () => this.load(),
      error: (error: HttpErrorResponse) => this.showError(error)
    });
  }

  private showError(error: HttpErrorResponse): void {
    this.error.set(error.status === 0
      ? 'Сервер недоступний. Перевірте, чи запущено backend.'
      : `Помилка ${error.status}: ${error.error?.error ?? 'невідома помилка'}`);
  }
}
