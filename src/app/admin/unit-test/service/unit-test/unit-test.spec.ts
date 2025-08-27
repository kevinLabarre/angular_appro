import { TestBed } from '@angular/core/testing';

import { UnitTest } from './unit-test';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

describe('UnitTest', () => {
  let service: UnitTest;
  let httpMock: HttpTestingController

  // Le beforeEach s'exécute avant chacun des tests ( les 'it' ci-dessous )
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(UnitTest);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify()  // Vérifie qu'il n'y a pas de requêtes HTTP en attente
    TestBed.resetTestingModule(); // Pour bien réinitialiser le 'TestBed' entre chaque test
  })

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getValue should return real value', () => {
    expect(service.getValue()).toBe(1);
  });

  it('add should return real value', () => {
    //Arrange
    const a = 1;
    const b = 2;
    const result = 3;

    // Act
    const add = service.add(a, b)

    // Assert
    expect(add).toBe(result);
  })


  // Pour la méthode asynchrone
  it('should get users form json-server', (done) => {

    const mockUsers = [
      {
        "id": 1,
        "username": "user@user.fr",
        "password": "user"
      },
      {
        "id": 2,
        "username": "admin@admin.fr",
        "password": "admin"
      }
    ]

    service.getUsers().subscribe(users => {
      expect(users).toEqual(mockUsers)
      done()
    })

    const req = httpMock.expectOne(`${environment.json_server_url}/users`)
    // expect(req.request.method).toBe('GET')
    req.flush(mockUsers)

  })
});
