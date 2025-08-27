import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonList } from './pokemon-list';
import { PokemonService } from '../../services/Pokemon/pokemon-service';
import { get } from 'http';
import { IPokemonList } from '../../../share/interfaces/IpokemonList';
import { IPokemon } from '../../../share/interfaces/IPokemon';
import { of } from 'rxjs';

describe('PokemonList', () => {
  let component: PokemonList;
  let fixture: ComponentFixture<PokemonList>;

  let pokemonServiceStub: Partial<PokemonService>

  beforeEach(() => {

    const pokemonResume: IPokemonList = {
      count: 0,
      next: null,
      previous: null,
      results: [
        {
          name: 'Pikachu',
          url: 'https://pokeapi.co/api/v2/pokemon/25/'
        },
        {
          name: 'Charmander',
          url: 'https://pokeapi.co/api/v2/pokemon/4/'
        }
      ]
    }

    const pokemonsFullList: IPokemon[] = [
      {
        name: 'Pikachu',
        sprites: {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
        },
        id: 25,
        types: [
          {
            type: {
              name: 'electric'
            }
          }
        ],
        height: 4,
        weight: 60
      },
      {
        name: 'Charmander',
        sprites: {
          front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
        },
        id: 4,
        types: [
          {
            type: {
              name: 'fire'
            }
          }
        ],
        height: 6,
        weight: 85
      }
    ]

    pokemonServiceStub = {
      getResumePokemons: jasmine.createSpy('getResumePokemons').and.returnValue(of(pokemonResume)),
      getFullPokemons: jasmine.createSpy('getFullPokemons').and.returnValue(of(pokemonsFullList)),
    }
  })

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonList],
      providers: [{ provide: PokemonService, useValue: pokemonServiceStub }]
    })
      .compileComponents();

    fixture = TestBed.createComponent(PokemonList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch pokemons on init', () => {

    // expect(pokemonServiceStub.getResumePokemons).toHaveBeenCalledTimes(1)
    expect(pokemonServiceStub.getFullPokemons).toHaveBeenCalledTimes(1)
    expect(component.pokemons.length).toBe(2)
  });

  it('should display the pokemons', () => {
    const pokemonElements = fixture.nativeElement.querySelectorAll('#pokeCard');
    expect(pokemonElements.length === 2)
  });

  it('should display not found', () => {
    component.pokemons = [];
    fixture.detectChanges(); // Pour détecter les changement lié au changement de la variable (ligne ci-dessus)

    const pokemonElements = fixture.nativeElement.querySelector('#notFoundMessage');

    expect(pokemonElements.textContent).toBe('Aucun pokemon trouvé')
  })
});
