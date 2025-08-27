import { Component, computed, effect, inject, signal, WritableSignal } from '@angular/core';
import { Button } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { IApiResponse } from '../../../share/interfaces/IApiResponse';
import { IAccount } from '../../../share/interfaces/IAccount';
import { BankAccountService } from '../../services/bankAccount/bank-account-service';
import { CurrencyPipe, DatePipe } from '@angular/common';


@Component({
  selector: 'app-account-primeng-page',
  imports: [Button, TableModule, DatePipe, CurrencyPipe],
  templateUrl: './account-primeng-page.html',
  styleUrl: './account-primeng-page.css'
})
export class AccountPrimengPage {
  private accountService = inject(BankAccountService)

  initialState = { page: 1, perPage: 5 }

  constructor() {
    // Déclence la fonction associé quand la valeur d'un des signaux lié à cette fonction est modifiée
    effect(() => {
      this.loadAccounts(); // dans loadAccounts on lit le signal 'paginationParams' -> donc quand sa valeur change,
      // ce effect se relance
    })
  }

  // Signal dont on ne peut pas modifier la valeur
  // accounts: Signal<IApiResponse<IAccount>> = signal({} as IApiResponse<IAccount>)

  // Signal() avec valeur modifiable
  respApi: WritableSignal<IApiResponse<IAccount>> = signal({} as IApiResponse<IAccount>)
  paginationParams = signal(this.initialState)

  ngOnInit(): void {
    this.loadAccounts();
  }

  handleClick(buttonAction: 'previous' | 'next' | 'reset') {
    if (buttonAction === 'next') {
      if (this.respApi().prev) {
        this.paginationParams.update(prev => { return { ...prev, page: this.respApi().prev! } })
      }
    }
    else if (buttonAction === 'previous') {
      if (this.respApi().next) {
        this.paginationParams.update(prev => { return { ...prev, page: this.respApi().next! } })
      }
    } else {
      this.paginationParams.set(this.initialState)
    }
  }

  // Pour reculer first and last affiché en bas de page, sous le tableau
  itemPaginations = computed(() => {
    const first = ((this.paginationParams().page - 1) * this.paginationParams().perPage)
    const last = first + this.paginationParams().perPage
    return { first, last }
  })

  pageChange(event: any) {
    // this.paginationParams.update(prev => { return { ...prev, page: event.page } })
    const PARAMS = {
      page: event.first / event.rows + 1,
      perPage: event.rows
    }

    this.paginationParams.set(PARAMS);
    console.log("PARAMS", PARAMS)
  }

  loadAccounts() {
    this.accountService.getPaginatedAccounts(this.paginationParams().page, this.paginationParams().perPage).subscribe({
      next: (resp: IApiResponse<IAccount>) => {
        console.log("response paginate", resp)
        this.respApi.set(resp)
      }
    })
  }
}
