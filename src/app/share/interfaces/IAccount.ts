export interface IAccount {
  id?: string; // champ optionnel ('?')
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  accountNumber: string;
  solde: number;
  lastTransactionDate: string;
  accountType: string;
}
