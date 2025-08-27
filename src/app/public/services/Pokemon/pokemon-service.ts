import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { concatMap, forkJoin, map, Observable } from 'rxjs';
import { IPokemonList } from '../../../share/interfaces/IpokemonList';
import { IPokemon } from '../../../share/interfaces/IPokemon';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private url = `${environment.api_pokemon_url}/?limit=25&offset=0`

  private http = inject(HttpClient)

  getResumePokemons(): Observable<IPokemonList> {
    return this.http.get<IPokemonList>(this.url)
  }

  getFullPokemons(): Observable<IPokemon[]> {
    return this.getResumePokemons().pipe(
      concatMap(
        (resp: IPokemonList) => forkJoin(resp.results.map(pokemon =>
          this.http.get<IPokemon>(pokemon.url).pipe(
            // Pour mapper correctement sur le bon type (attention, la couche typescript est enlevé lors de la compilation)
            map(pokemon => {
              const { name, sprites, id, types, height, weight } = pokemon
              return { name, sprites, id, types, height, weight }
            })
          )))
      )
    )
  }

}
