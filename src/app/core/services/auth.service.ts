import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private API = 'http://localhost:8080/api/auth';

  register(data: any) {
    return this.http.post(`${this.API}/register`, data);
  }

  login(data: any) {
    return this.http.post<any>(`${this.API}/login`, data);
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    this.http.post('/api/auth/logout', {}).subscribe(() => {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    });
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
