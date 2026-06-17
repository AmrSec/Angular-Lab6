import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://dummyjson.com/auth/login';

  private _accessToken = signal<string | null>(localStorage.getItem('Token'));
  
  isLoggedIn = computed(() => !!this._accessToken());

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: any) {
    return this.http.post<any>(this.apiUrl, credentials).pipe(
      tap(res => {
        const token = res.Token;
        localStorage.setItem('Token', token);
        this._accessToken.set(token);
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  logout() {
    localStorage.removeItem('Token');
    this._accessToken.set(null);
    this.router.navigate(['/login']);
  }

  getToken() {
    return this._accessToken();
  }
}
