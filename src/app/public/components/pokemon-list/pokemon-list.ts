import { Component, inject, OnInit } from '@angular/core';
import { PokemonService } from '../../services/Pokemon/pokemon-service';
import { IPokemon } from '../../../share/interfaces/IPokemon';
import { PokemonCard } from "../pokemon-card/pokemon-card";

@Component({
  selector: 'app-pokemon-list',
  imports: [PokemonCard],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonList implements OnInit {

  private service = inject(PokemonService)

  pokemons: IPokemon[] = []

  ngOnInit(): void {
    this.service.getFullPokemons().subscribe((pokemons) => this.pokemons = pokemons)
  }

}
