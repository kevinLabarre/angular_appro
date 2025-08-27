import { Component, input } from '@angular/core';
import { IPokemon } from '../../../share/interfaces/IPokemon';

@Component({
  selector: 'app-pokemon-card',
  imports: [],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css'
})
export class PokemonCard {
  pokemon = input.required<IPokemon>()
}
