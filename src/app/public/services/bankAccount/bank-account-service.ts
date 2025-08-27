import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IAccount } from '../../../share/interfaces/IAccount';
import { environment } from '../../../../environments/environment';
import { IApiResponse } from '../../../share/interfaces/IApiResponse';

@Injectable({
  providedIn: 'root'
})
export class BankAccountService {

  // constructor(private http: HttpClient) { }

  private http = inject(HttpClient)

  private url = `${environment.json_server_url}/bankAccounts`

  public getAccounts(): Observable<IAccount[]> {
    return this.http.get<IAccount[]>(this.url)
  }

  public getPaginatedAccounts(page: number, perPage: number): Observable<IApiResponse<IAccount>> {
    return this.http.get<IApiResponse<IAccount>>(`${this.url}/?_page=${page}&_per_page=${perPage}`)
  }

}
