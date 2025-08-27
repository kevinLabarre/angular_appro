import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, HttpClientTestingModule, provideHttpClientTesting } from '@angular/common/http/testing';

import { UnitTestPage } from './unit-test-page';
import { provideHttpClient } from '@angular/common/http';
import { UnitTest } from '../../service/unit-test/unit-test';
import { of } from 'rxjs';

describe('UnitTestPage', () => {
  let component: UnitTestPage;
  let fixture: ComponentFixture<UnitTestPage>;

  let httpMock: HttpTestingController

  let userServiceStub: Partial<UnitTest>; // UnitTest est un service (c'est le service qui contient notre observable)

  // Avant angular 17
  // beforeEach(async () => {
  //   await TestBed.configureTestingModule({
  //     imports: [UnitTestPage, HttpClientTestingModule]
  //   })
  //     .compileComponents();

  //   httpMock = TestBed.inject(HttpTestingController)
  // });


  beforeEach(() => {
    const users = [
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

    userServiceStub = {
      user$: of(users),
      getUsers: jasmine.createSpy('getUsers').and.returnValue(of(users))
    }
  })

  // Depuis angular 17
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitTestPage],
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: UnitTest, useValue: userServiceStub }]
    })
      .compileComponents();

    httpMock = TestBed.inject(HttpTestingController)
    fixture = TestBed.createComponent(UnitTestPage);
    component = fixture.componentInstance;
    // fixture.detectChanges();
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  afterEach(() => {
    // httpMock.verify() est une méthode utilisée dans les tests unitaires pour vérifier si toutes les requêtes HTTP programmées
    // avec httpMock ont été effectuées correctement.
    httpMock.verify()
    TestBed.resetTestingModule();
  })


  it('should display a list of users', async () => {
    fixture.detectChanges();

    httpMock.expectOne('http://localhost:3000/users').flush([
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
    ])

    await fixture.whenStable(); // Garantit que toutes les opérations asynchrones se sont terminées
    fixture.detectChanges();

    // const userElements = fixture.nativeElement.querySelector('#monId'); // Pour aller chercher avec un id
    const userElements = fixture.nativeElement.querySelectorAll('li'); // Renvoie un tableau de tous nos '<li></li>'

    expect(userElements.length).toBe(2);
    expect(userElements[0].textContent).toBe('user@user.fr');
    expect(userElements[1].textContent).toBe('admin@admin.fr');
  })

  it("should fetch users on initialization", () => {
    // component.ngOnInit()
    fixture.detectChanges();

    // Pour neutraliser la requête HTTP qui est présente dans le onInit mais qu'on
    // ne veut pas tester dans ce test
    httpMock.expectOne('http://localhost:3000/users').flush([]);

    expect(userServiceStub.getUsers).toHaveBeenCalledTimes(1)
  })

  // Pour tester les observables renvoyés par un service
  // describe("Test our observables", () => {
  //   it("should fetch users on initialization", () => {
  //     component.ngOnInit()
  //     expect(userServiceStub.getUsers).toHaveBeenCalled();
  //   })
  // })

});
