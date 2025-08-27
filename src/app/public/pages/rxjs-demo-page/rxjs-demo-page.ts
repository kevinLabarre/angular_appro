import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RxjsDemoService } from '../../services/RxjsDemo/rxjs-demo-service';
import { Subscription } from 'rxjs';
import { PokemonList } from "../../components/pokemon-list/pokemon-list";

@Component({
  selector: 'app-rxjs-demo-page',
  imports: [PokemonList],
  templateUrl: './rxjs-demo-page.html',
  styleUrl: './rxjs-demo-page.css'
})
export class RxjsDemoPage implements OnInit, OnDestroy {


  private service = inject(RxjsDemoService)

  private subscription = new Subscription()

  ngOnInit(): void {
    // Création
    this.subscription.add(this.service.myObs.subscribe(resp => console.log("1", resp)))
    this.subscription.add(this.service.myObs2.subscribe(resp => console.log("2", resp)))
    // this.subscription.add(this.service.myObs3.subscribe(resp => console.log("3", resp)))
    // this.subscription.add(this.service.myObs4.subscribe(resp => console.log("4", resp)))

    // Transformation
    this.subscription.add(this.service.myObs5.subscribe(resp => console.log("5", resp)))
    this.subscription.add(this.service.myObs6.subscribe(resp => console.log("6", resp)))
    this.subscription.add(this.service.myObs7.subscribe(resp => console.log("7", resp)))
    this.subscription.add(this.service.myObs8.subscribe(resp => console.log("8", resp)))
    this.subscription.add(this.service.myObs9.subscribe(resp => console.log("9", resp)))

    // Filtrage
    this.subscription.add(this.service.myObs10.subscribe(resp => console.log("10", resp)))
    this.subscription.add(this.service.myObs11.subscribe(resp => console.log("11", resp)))
    this.subscription.add(this.service.myObs12.subscribe(resp => console.log("12", resp)))
    this.subscription.add(this.service.myObs13.subscribe(resp => console.log("13", resp)))
    this.subscription.add(this.service.myObs14.subscribe(resp => console.log("14", resp)))

    // Combinaison de plusieurs observables
    this.subscription.add(this.service.myObs15.subscribe(resp => console.log("15", resp)))
    this.subscription.add(this.service.myObs16.subscribe(resp => console.log("16", resp)))
    this.subscription.add(this.service.myObs17.subscribe(resp => console.log("17", resp)))

  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe(); // Pour se désabonner
  }


}
