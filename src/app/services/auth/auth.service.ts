import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { environment } from '../../../environments/environment';

interface LoginResponse {
  accessToken: string;
  user: User;
}

interface AuthState {
  isAuthenticated: boolean;
  user: LoginResponse['user'] | null;
  token: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  readonly API_URL = environment.domain;
  private authUrl = this.API_URL + '/auth/login';
  private authState = new BehaviorSubject<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null
  });

  authState$ = this.authState.asObservable();

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadFromStorage();
    }
  }

  getCurrentAuthState(): AuthState {
    return this.authState.getValue();
  }

  login(identifier: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.authUrl, { identifier, password }).pipe(
      tap(response => {
        if (isPlatformBrowser(this.platformId)) {
          this.saveToStorage(response);
        }
        this.updateAuthState(true, response.user, response.accessToken);
        this.router.navigate(['/posts']);
      }),
      catchError(error => {
        console.error('Error en login:', error);
        return throwError(() => error);  // Propaga como error (usa arrow para compatibilidad)
      })
    );
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    }
    this.updateAuthState(false, null, null);
    this.router.navigate(['/login']);
  }

  private saveToStorage(response: LoginResponse) {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('user', JSON.stringify(response.user));
  }

  private loadFromStorage() {
    const token = localStorage.getItem('accessToken');
    const user = localStorage.getItem('user');
    if (token && user) {
      this.updateAuthState(true, JSON.parse(user), token);
    }
  }

  private updateAuthState(isAuthenticated: boolean, user: LoginResponse['user'] | null, token: string | null) {
    this.authState.next({ isAuthenticated, user, token });
  }

  // Método para chequear expiración (decodifica JWT manualmente o usa jwt-decode)
  isTokenExpired(token: string): boolean {
    token;
    // Instala jwt-decode: npm install jwt-decode
    // import jwtDecode from 'jwt-decode';
    // const decoded: any = jwtDecode(token);
    // return decoded.exp < Date.now() / 1000;
    return false;  // Implementa según tu JWT
  }
}