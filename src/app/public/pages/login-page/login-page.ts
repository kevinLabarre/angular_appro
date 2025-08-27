import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { AuthService } from '../../services/auth/auth-service';


@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, MessageModule, FormsModule, InputTextModule, ButtonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage implements OnInit {

  loginForm!: FormGroup

  private fb = inject(FormBuilder)
  private service = inject(AuthService)

  private formSubmit = false;

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: new FormControl('', [Validators.email, Validators.required]),
      password: new FormControl('', Validators.required)
    })
  }

  // isInvalid(key: string) {
  //   return this.loginForm.get(key)?.invalid
  // }

  onSubmit() {
    if (this.loginForm.valid) {
      this.service.getUsers(this.loginForm.value).subscribe({
        next: resp => console.log(resp),
        error: err => console.error(err)
      })
    } else this.formSubmit = true
  }

  isInvalid(controlName: string) {
    const control = this.loginForm.get(controlName);
    return control?.invalid && (control.touched || this.formSubmit);
  }

}
