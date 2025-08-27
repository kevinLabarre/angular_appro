import { Routes } from '@angular/router';
import { Homepage } from './pages/homepage/homepage';
import { AccountPrimengPage } from './pages/account-primeng-page/account-primeng-page';
import { RxjsDemoPage } from './pages/rxjs-demo-page/rxjs-demo-page';
import { LoginPage } from './pages/login-page/login-page';

export const PUBLIC_ROUTES: Routes = [
  { path: "", component: Homepage },
  { path: "comptes", component: AccountPrimengPage },
  { path: "demo-rxjs", component: RxjsDemoPage },
  { path: "se-connecter", component: LoginPage }
];
