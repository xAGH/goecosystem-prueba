import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoginPayload } from '../../features/auth/pages/login/models/login-payload';
import { LoginResponse } from '../../features/auth/pages/login/models/login-response';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/auth/login';

  login(data: LoginPayload) {
    return this.http.post<LoginResponse>(this.baseUrl, data);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }
}
