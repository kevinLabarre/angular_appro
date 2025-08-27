import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { UnitTestPage } from "../../unit-test/component/unit-test-page/unit-test-page";
import { ShareDataService } from '../../../public/services/shareData/share-data-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-home-page',
  imports: [UnitTestPage],
  templateUrl: './admin-home-page.html',
  styleUrl: './admin-home-page.css'
})
export class AdminHomePage implements OnInit, OnDestroy {

  private shareDataService = inject(ShareDataService)

  private subscription: Subscription = new Subscription();

  ngOnInit(): void {
    // Pour mettre à jour la valeur
    // -> On peut mettre à jour la valeur depuis n'importe quel composant
    this.shareDataService.updateData('Nouvelle valeur passée par le composant !');

    // Pour s'abonner à la valeur
    // On peut s'abonner depuis n'importe quel composant (-> Pour partager des données entre composants / services)
    this.subscription.add(this.shareDataService.currentData$.subscribe(data => {
      console.log(data);
    }))

    // Pour obtenir sans abonnement
    console.log(this.shareDataService.getCurrentValue());
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
