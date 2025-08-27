import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { catchError, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient)
  private router = inject(Router)

  private url = `${environment.json_server_url}/users`


  // Pour faire un fake login avec json server
  getUsers({ username, password }: { username: string, password: string }) {
    return this.http.get<{ username: string, password: string }[]>(this.url).pipe(
      tap(resp => {
        const user = resp.find(u => u.username === username && u.password === password)
        if (user) {
          sessionStorage.setItem('token', 'TOKEN_USER')
          this.router.navigate(['/admin'])
          // return resp
        } else {
          // On throw une erreur pour 'passer' dans le catchError ci-dessous
          throw new Error('identifiants incorrects dans le .tap')
        }
      }),
      catchError((err) => {
        return throwError(() => err)
      })
    )
  }

}
