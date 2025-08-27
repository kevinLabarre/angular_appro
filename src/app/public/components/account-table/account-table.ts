import { Component, input, Input } from '@angular/core';
import { IAccount } from '../../../share/interfaces/IAccount';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-account-table',
  imports: [TableModule],
  templateUrl: './account-table.html',
  styleUrl: './account-table.css'
})
export class AccountTable {

  // @Input() accounts: IAccount[] = [];


  // accounts = input.required<IAccount[]>() // Nouvelle syntaxe: accounts est un 'signal()'
  // Attention, tester sans le .required

  accounts = input<IAccount[]>() // Nouvelle syntaxe: accounts est un 'signal()'


}
