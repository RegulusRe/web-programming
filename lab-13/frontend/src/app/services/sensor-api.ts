import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Sensor, SensorInput, SensorPage, SensorQuery, SensorSummary } from '../models/sensor';

@Injectable({ providedIn: 'root' })
export class SensorApi {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl;

  search(query: SensorQuery): Observable<SensorPage> {
    let params = new HttpParams().set('sort', query.sort).set('order', 'desc').set('limit', 100);

    if (query.search.trim()) {
      params = params.set('search', query.search.trim());
    }
    if (query.status) {
      params = params.set('status', query.status);
    }
    return this.http.get<SensorPage>(`${this.url}/search`, { params });
  }

  summary(): Observable<SensorSummary> {
    return this.http.get<SensorSummary>(`${this.url}/statistics/summary`);
  }

  create(sensor: SensorInput): Observable<Sensor> {
    return this.http.post<Sensor>(this.url, sensor);
  }

  update(id: string, sensor: SensorInput): Observable<Sensor> {
    return this.http.patch<Sensor>(`${this.url}/${id}`, sensor);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
