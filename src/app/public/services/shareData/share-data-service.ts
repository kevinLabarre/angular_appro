import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShareDataService {

  // Initialisation du BehaviorSubject avec une valeur par défaut
  private dataSource = new BehaviorSubject<string>('Valeur initiale');

  // Observable exposé publiquement pour que les composants puissent s'y abonner
  public currentData$ = this.dataSource.asObservable();

  // Méthode pour mettre à jour la valeur
  updateData(newData: string): void {
    this.dataSource.next(newData);
  }

  // Méthode pour obtenir la valeur actuelle sans s'abonner
  getCurrentValue(): string {
    return this.dataSource.getValue();
  }

}
