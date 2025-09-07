import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  private url = 'http://localhost:5000/users';

  signup(fd: FormData): Observable<any> {
    return this.http.post<any>(`${this.url}/signup`, fd).pipe(
      map((response) => {
        return response; 
      })
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.url}/login`, { email, password }).pipe(
      map((response) => {
        return response.data.user;
      })
    );
  }
}

