import { Component, inject, OnInit } from '@angular/core';
import { BankAccountService } from '../../services/bankAccount/bank-account-service';
import { Observable } from 'rxjs';
import { IAccount } from '../../../share/interfaces/IAccount';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { AccountTable } from "../../components/account-table/account-table";
import { AccountListPaginate } from "../../components/account-list-paginate/account-list-paginate";
import { AccountListPaginateWithEffect } from "../../components/account-list-paginate-with-effect/account-list-paginate-with-effect";

@Component({
  selector: 'app-homepage',
  imports: [AsyncPipe, JsonPipe, AccountTable, AccountListPaginate, AccountListPaginateWithEffect],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css'
})
export class Homepage implements OnInit {

  private bankAccountService = inject(BankAccountService);

  // Méhotde 1 -> avec le pipe
  // Pour utiliser avec le pipe async
  accountsObsevable$: Observable<IAccount[]> = this.bankAccountService.getAccounts();

  // Méthode 2
  accounts: IAccount[] = [];

  ngOnInit(): void {
    // this.bankAccountService.getAccounts().subscribe(acc => {
    //   this.accounts = acc;
    // })

    this.bankAccountService.getAccounts().subscribe({
      next: acc => this.accounts = acc,
      error: err => console.error(err),
      complete: () => console.log('requete terminée !')
    })
  }


}
