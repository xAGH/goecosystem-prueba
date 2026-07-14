import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse, PaginatedResponse, Patient, PatientPayload } from '../models/patient';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api/patients';

  list(filters?: {
    nombre?: string;
    estado?: string;
    prioridad?: string;
    page?: number;
    limit?: number;
  }): Observable<PaginatedResponse<Patient>> {
    let params = new HttpParams();
    if (filters?.nombre) params = params.set('nombre', filters.nombre);
    if (filters?.estado) params = params.set('estado', filters.estado);
    if (filters?.prioridad) params = params.set('prioridad', filters.prioridad);
    if (filters?.page) params = params.set('page', filters.page);
    if (filters?.limit) params = params.set('limit', filters.limit);
    return this.http
      .get<ApiResponse<PaginatedResponse<Patient>>>(this.base, { params })
      .pipe(map((res) => res.data));
  }

  getById(id: number): Observable<Patient> {
    return this.http
      .get<ApiResponse<Patient>>(`${this.base}/${id}`)
      .pipe(map((res) => res.data));
  }

  create(payload: PatientPayload): Observable<Patient> {
    return this.http
      .post<ApiResponse<Patient>>(this.base, payload)
      .pipe(map((res) => res.data));
  }

  update(id: number, payload: Partial<PatientPayload>): Observable<Patient> {
    return this.http
      .patch<ApiResponse<Patient>>(`${this.base}/${id}`, payload)
      .pipe(map((res) => res.data));
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http
      .delete<ApiResponse<{ message: string }>>(`${this.base}/${id}`)
      .pipe(map((res) => res.data));
  }
}
