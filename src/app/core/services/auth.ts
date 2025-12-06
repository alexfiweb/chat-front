import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:4000/auth/google'; // tu endpoint del backend
  user = signal<any | null>(null);

  constructor(private http: HttpClient) {}

  loginWithGoogle(idToken: string) {
    return this.http.post<{ token: string; user: any }>(this.apiUrl, {
      idToken,
    });
  }

  setUser(user: any) {
    this.user.set(user);
    localStorage.setItem('user', JSON.stringify(user));
  }

  logout() {
    this.user.set(null);
    localStorage.removeItem('user');
  }

  restoreSession() {
    const stored = localStorage.getItem('user');
    if (stored) this.user.set(JSON.parse(stored));
  }
}
