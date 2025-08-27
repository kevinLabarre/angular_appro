import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminNavbar } from "../components/admin-navbar/admin-navbar";

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, AdminNavbar],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
  // Ici, on peut gérer les 'providers' qui seront utilisés uniquement dans l'espace admin
  providers: []
})
export class AdminLayout {

}
