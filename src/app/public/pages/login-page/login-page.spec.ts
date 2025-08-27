import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { LoginPage } from './login-page';
import { AuthService } from '../../services/auth/auth-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;

  let userServiceStub: Partial<AuthService>;

  beforeEach(() => {

    const serviceResponse = [{
      username: 'admin@admin.fr',
      password: 'admin'
    }, {
      username: 'user@user.fr',
      password: 'user'
    }];

    userServiceStub = {
      getUsers: jasmine.createSpy('getUsers').and.returnValue(of(serviceResponse))
    }
  })

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPage, ReactiveFormsModule],
      providers: [FormBuilder,
        { provide: AuthService, useValue: userServiceStub },
        provideNoopAnimations()
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create form', () => {
    expect(component.loginForm).toBeTruthy();
    // Pour vérifier que les controles sont présents dans le formulaire
    expect(component.loginForm.get('username')).toBeTruthy();
    expect(component.loginForm.get('password')).toBeTruthy();

    // Pour vérifier que les controles sont initialisés avec des valeurs vide
    expect(component.loginForm.get('username')!.value).toBe('');
    expect(component.loginForm.get('password')!.value).toBe('');
  });

  it('should make all fields required', () => {
    const nameControl = component.loginForm.get('username');
    const passwordControl = component.loginForm.get('password');

    // set les controles avec des valeurs vides
    nameControl?.setValue('')
    passwordControl?.setValue('')

    expect(nameControl?.valid).toBeFalsy();
    expect(passwordControl?.valid).toBeFalsy();
  })

  it('should validate email format', () => {
    const nameControl = component.loginForm.get('username');

    // set avec un format incorrect
    nameControl!.setValue('test-incorrect.fr')
    expect(nameControl?.valid).toBeFalsy();

    // set avec un format correct
    nameControl!.setValue('test@incorrect.fr')
    expect(nameControl?.valid).toBeTruthy();
  })

  it('should call onSubmit when form is valid', () => {
    const credential = {
      username: 'admin@admin.fr',
      password: 'admin'
    }

    component.loginForm.setValue(credential)

    component.onSubmit()

    // expect(userServiceStub.getUsers).toHaveBeenCalled()
    expect(userServiceStub.getUsers).toHaveBeenCalledWith(credential)

  })

  it('should NOT call onSubmit when form is invalid', () => {
    const credential = {
      username: 'admin-admin.fr',
      password: ''
    }

    component.loginForm.setValue(credential)

    component.onSubmit()
    expect(userServiceStub.getUsers).toHaveBeenCalledTimes(0)
  })

  it('should display email error message when email is invalid', () => {
    const nameControl = component.loginForm.get('username');

    // set le 'username' avec une valeur vide (-> pour déclencher l'erreur 'Required')
    nameControl?.setValue('')
    nameControl?.markAsTouched()

    fixture.detectChanges();

    const errorRequiredElement = fixture.nativeElement.querySelector('#error-username-required');
    const errorFormatElement = fixture.nativeElement.querySelector('#error-username-format');

    expect(errorRequiredElement).toBeTruthy(); // Pour vérifier la présence de l'élement
    expect(errorRequiredElement.textContent).toContain('Email is required.') // Vérifier le contenu de ce qui est affiché

    expect(errorFormatElement).toBeFalsy(); // Vérifier que l'erreur 'format' ne se déclenche pas


    // TEST DEUXIEME CAS

    // set le 'username' avec une valeur vide (-> pour déclencher l'erreur 'Required')
    nameControl?.setValue('incorrect-email.fr')
    nameControl?.markAsTouched()

    fixture.detectChanges();

    const errorRequiredElement2 = fixture.nativeElement.querySelector('#error-username-required');
    const errorFormatElement2 = fixture.nativeElement.querySelector('#error-username-format');

    expect(errorFormatElement2).toBeTruthy();
    expect(errorFormatElement2.textContent).toContain('Please enter a valid email.')

    expect(errorRequiredElement2).toBeFalsy();
  })




});
