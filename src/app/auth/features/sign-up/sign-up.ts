import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../data-access/auth.service';
import { Router, RouterLink } from '@angular/router';

interface LoginForm {
  email: FormControl<string>,
  password: FormControl<string>,
}

@Component({
  selector: 'app-sign-up',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styles: ``,
})
export default class SignUp {

  private _authService = inject(AuthService);

  private _formBuilder = inject(FormBuilder);

  private _router = inject(Router);

  constructor() {}

    form = this._formBuilder.group<LoginForm>({
      email: this._formBuilder.nonNullable.control(
        '',
        [Validators.required, Validators.email],
      ),

      password: this._formBuilder.nonNullable.control(
        '',
        Validators.required,
      ),
    });

  submit(){
    if(this.form.invalid) return;

    const {email, password} = this.form.getRawValue();

    this._authService.signUp(email, password).subscribe({
      next: response => {
        this._router.navigateByUrl('/dashboard');
      },
      error: error => {
        console.log(error);
      }
    })
  }
}
