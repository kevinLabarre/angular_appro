import { Component, inject, OnInit, signal, Signal, WritableSignal } from '@angular/core';
import { BankAccountService } from '../../services/bankAccount/bank-account-service';
import { IApiResponse } from '../../../share/interfaces/IApiResponse';
import { IAccount } from '../../../share/interfaces/IAccount';
import { AccountTable } from "../account-table/account-table";
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-account-list-paginate',
  imports: [AccountTable, ButtonModule],
  templateUrl: './account-list-paginate.html',
  styleUrl: './account-list-paginate.css'
})
export class AccountListPaginate implements OnInit {

  private accountService = inject(BankAccountService)

  // Signal dont on ne peut pas modifier la valeur
  // accounts: Signal<IApiResponse<IAccount>> = signal({} as IApiResponse<IAccount>)

  // Signal() avec valeur modifiable
  respApi: WritableSignal<IApiResponse<IAccount>> = signal({} as IApiResponse<IAccount>)

  handlePreviousPage() {
    if (this.respApi().prev) {
      this.loadAccounts(this.respApi().prev!, 5)
    }
  }

  handleNextPage() {
    if (this.respApi().next) {
      this.loadAccounts(this.respApi().next!, 5)
    }
  }

  ngOnInit(): void {
    this.loadAccounts(1, 5);
  }

  loadAccounts(page: number, perPage: number) {
    this.accountService.getPaginatedAccounts(page, perPage).subscribe({
      next: (resp: IApiResponse<IAccount>) => {
        console.log("response paginate", resp)
        this.respApi.set(resp)
      }
    })
  }

}
