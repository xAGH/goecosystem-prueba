import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse, Eps } from '../models/patient';

@Injectable({ providedIn: 'root' })
export class EpsService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api/eps';

  list(): Observable<Eps[]> {
    return this.http.get<ApiResponse<Eps[]>>(this.base).pipe(map((res) => res.data));
  }
}
