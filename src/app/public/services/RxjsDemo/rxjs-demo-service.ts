import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import {
  concatMap, debounceTime, distinctUntilChanged, filter, from,
  interval, map, mergeMap, Observable, of, switchMap, take, timer, combineLatest,
  forkJoin,
  merge
} from 'rxjs';
import { IAccount } from '../../../share/interfaces/IAccount';
import { HttpClient } from '@angular/common/http';
import { IAccountResume } from '../../../share/interfaces/IAccountResume';

@Injectable({
  providedIn: 'root'
})
export class RxjsDemoService {
  private http = inject(HttpClient)

  private url = `${environment.json_server_url}/bankAccounts`

  public getAccounts(): Observable<IAccount[]> {
    return this.http.get<IAccount[]>(this.url)
  }

  public getAccountById(id: number): Observable<IAccount> {
    return this.http.get<IAccount>(`${this.url}/${id}`)
  }

  // 1. Création
  myObs = of(1, 2, 3) // à partir de valeurs
  myObs2 = from([1, 2, 3]) // à partir d'un tableau

  myObs3 = interval(1000) // toutes les secondes

  myObs4 = timer(2000) // attend 2 secondes avant que la donnée soit disponible

  // 2. Transformation
  myObs5 = this.myObs.pipe(
    map(val => val * 2)
  )

  myObs6: Observable<IAccountResume[]> = this.getAccounts().pipe(
    map((resp: IAccount[]) => resp.map((account: IAccount) => {
      return {
        id: account.id,
        fullName: account.firstName + ' ' + account.lastName,
        mail: account.email,
        cptNumber: account.accountNumber,
        solde: account.solde
      }
    }))
  )

  // Le switchMap passe à un nouvel observable et annule le précédent
  // --> ici, on gardra uniquement le 'dernier' getById (celui qui s'envoie avc la dernière valeur)
  myObs7 = of(1, 2, 3).pipe(switchMap(value => this.getAccountById(value)))
  myObs8 = of(1, 2, 3).pipe(mergeMap(value => this.getAccountById(value)))

  //  concatMap  nous garantit que les opérations asynchrones sont exécutées séquentiellement et dans l'ordre des valeurs émises.
  // mergeMap : Si vous utilisiez mergeMap à la place de concatMap, les timers seraient exécutés en parallèle. Les valeurs pourraient être émises dans un ordre différent de celui dans lequel elles ont été émises par source.
  myObs9 = of(1, 2, 3).pipe(concatMap(value => this.getAccountById(value)))


  // 3. Filtrage
  myObs10 = of(1, 2, 3).pipe(filter((n) => n > 1))

  myObs11 = this.getAccounts().pipe(
    map((accounts: IAccount[]) => accounts.filter((acc: IAccount) => acc.solde > 1000))
  )

  // Limiter le nombre d'émissions
  myObs12 = of(1, 2, 3, 4, 5, 6, 7, 8, 9).pipe(take(5))

  // Attendre avant la prochaine émission (très utilisé sur les barres de recherche)
  myObs13 = of(1, 2, 3).pipe(debounceTime(3000))

  // Ignorer les doublons consécutifs
  myObs14 = of(1, 2, 2, 2, 3, 1, 3).pipe(distinctUntilChanged())

  // 4. Combinaisons

  // combineLatest, forkJoin, merge
  // prend la dernière valeur de la première source (3) et la combine avec chaque nouvelle valeur de la deuxième source.
  myObs15 = combineLatest([from([1, 2, 3]), from(['a', 'b', 'c'])])

  // Fusion de plusieurs observables pour obtenir une seule réponse
  myObs16 = forkJoin([from([1, 2, 3]), from(['a', 'b', 'c'])])

  // Fusion de plusieurs observables, ils sont renvoyés les un après les autres
  myObs17 = merge(from([1, 2, 3]), from(['a', 'b', 'c']))

}
