
import { Component, effect, inject, OnInit, signal, Signal, WritableSignal } from '@angular/core';
import { BankAccountService } from '../../services/bankAccount/bank-account-service';
import { IApiResponse } from '../../../share/interfaces/IApiResponse';
import { IAccount } from '../../../share/interfaces/IAccount';
import { AccountTable } from "../account-table/account-table";
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-account-list-paginate-with-effect',
  imports: [AccountTable, ButtonModule],

  templateUrl: './account-list-paginate-with-effect.html',
  styleUrl: './account-list-paginate-with-effect.css'
})
export class AccountListPaginateWithEffect implements OnInit {

  private accountService = inject(BankAccountService)

  constructor() {
    // Déclence la fonction associé quand la valeur d'un des signaux lié à cette fonction est modifiée
    effect(() => {
      // console.log(this.paginationParams());
      this.loadAccounts();
    })
  }

  // Signal dont on ne peut pas modifier la valeur
  // accounts: Signal<IApiResponse<IAccount>> = signal({} as IApiResponse<IAccount>)

  // Signal() avec valeur modifiable
  respApi: WritableSignal<IApiResponse<IAccount>> = signal({} as IApiResponse<IAccount>)
  paginationParams = signal({
    page: 1,
    perPage: 5
  })

  ngOnInit(): void {
    this.loadAccounts();
  }

  handleClick(buttonAction: 'previous' | 'next') {
    if (buttonAction === 'previous') {
      if (this.respApi().prev) {
        this.paginationParams.update(prev => { return { ...prev, page: this.respApi().prev! } })
      }
    } else {
      if (this.respApi().next) {
        this.paginationParams.update(prev => { return { ...prev, page: this.respApi().next! } })
      }
    }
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




