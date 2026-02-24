import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../api/user';
import { Observable, map, tap, catchError, throwError } from 'rxjs';
import { Utilisateur } from '../api/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'TOKEN';
  API_URL="http://conasurbackend.asdahs.online/burkina/faso/conasur/pdi/v1";

  constructor(private http: HttpClient, private router: Router) { }

  authenticate(login: Utilisateur): Observable<{ token: string; user: Utilisateur, }> {
    return this.http.post<{ user: Utilisateur; access_token: string; refresh_token: string }>(`${this.API_URL}/auth/authenticate`, login).pipe(
      map(response => {
        // Renommer access_token en token
        return {
          token: response.access_token,
          user: response.user,
          refresh_token: response.refresh_token
        };
      }),
      tap(({ token, user ,refresh_token}) => {
        console.log(user)
        console.log(token)
        console.log(refresh_token)
        this.saveToken(token);
        this.saveRefreshToken(refresh_token); // Vous pouvez ajouter un saveRefreshToken si besoin
        localStorage.setItem('USER', JSON.stringify(user));
      }),
      catchError(err => {
        // Gérer les erreurs ici
        return throwError(err);
      })
    );
}



 saveToken(token: string): void {
    localStorage.setItem('ACCESS_TOKEN', token);
}

 saveRefreshToken(token: string): void {
    localStorage.setItem('REFRESH_TOKEN', token);
}

getAccessToken(): string | null {
    return localStorage.getItem('ACCESS_TOKEN');
}

getRefreshToken(): string | null {
    return localStorage.getItem('REFRESH_TOKEN');
}

  logOut(): void {
    try {
      localStorage.removeItem('ACCESS_TOKEN');
      this.getAccessToken();
      localStorage.removeItem('REFRESH_TOKEN');
      localStorage.removeItem('USER');
      this.router.navigate(['/login']).catch(err => {
        console.error('Navigation error:', err);
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  getUser(): User | null {
    const user = localStorage.getItem("USER");
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }
}
