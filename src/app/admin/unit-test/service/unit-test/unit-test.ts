import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../../../environments/environment';

interface IUser {
  username: string,
  password: string,
  id: number
}

@Injectable({
  providedIn: 'root'
})
export class UnitTest {

  private http = inject(HttpClient);
  private url = `${environment.json_server_url}/users`

  private _user: BehaviorSubject<IUser[]> = new BehaviorSubject<IUser[]>([] as IUser[])
  readonly user$: Observable<IUser[]> = this._user.asObservable();


  getValue() {
    return 1
  }

  add(a: number, b: number) {
    return a + b
  }

  getUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>(this.url)
  }

  loadUsers() {
    return this.getUsers().pipe(
      tap((resp: IUser[]) => this._user.next(resp))
    )
  }


}
