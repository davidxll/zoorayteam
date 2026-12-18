import { NgClass } from '@angular/common';
import { RouterLinkWithHref } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { repeatPasswordValidator } from 'src/app/validators/repeat-password.validator';
import { passwordValidator } from 'src/app/validators/password.validator';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [NgClass, RouterLinkWithHref, ReactiveFormsModule],
  template: `
    <div class="container 2xl:mt-24 flex flex-col items-center mx-auto p-4">
      <section class="grid grid-cols-1 md:grid-cols-7 w-full gap-12 max-w-4xl mx-auto">
        <aside class="bg-gray-900 shadow-md rounded-md md:col-span-3 p-8 order-2 md:order-1">
          <h2 class="text-2xl text-purple-400 mb-5">Sign Up Guidelines</h2>

          <article class="mb-5">
            <h3 class="font-semibold">First Name</h3>
            <div [ngClass]="{
              'text-green-500': !getControls.firstName.hasError('required'),
              'text-red-500': !getControls.firstName.untouched && getControls.firstName.hasError('required')
            }" class="text-gray-500">Not empty</div>
          </article>

          <article class="mb-5">
            <h3 class="font-semibold">Last Name</h3>
            <div [ngClass]="{
              'text-green-500': !getControls.lastName.hasError('required'),
              'text-red-500': !getControls.lastName.untouched && getControls.lastName.hasError('required')
            }" class="text-gray-500">Not empty</div>
          </article>

          <article class="mb-5">
            <h3 class="font-semibold">Email Address</h3>
            <div [ngClass]="{
              'text-green-500': !getControls.email.hasError('required'),
              'text-red-500': !getControls.email.untouched && getControls.email.hasError('required')
            }" class="text-gray-500">Not empty</div>
            <div [ngClass]="{
              'text-green-500': !getControls.email.hasError('required') && !getControls.email.hasError('email'),
              'text-red-500': !getControls.email.untouched && getControls.email.hasError('required') || !getControls.email.hasError('required') && getControls.email.hasError('email')
            }" class="text-gray-500">Is a valid email address</div>
          </article>

          <article class="mb-5">
            <h3 class="font-semibold">Password</h3>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('required'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('required')
            }" class="text-gray-500">Not empty</div>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('notLong'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('notLong')
            }" class="text-gray-500">Minimum 8 characters</div>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('noUpperCase'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('noUpperCase')
            }" class="text-gray-500">Has an upper case letter</div>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('noLowerCase'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('noLowerCase')
            }" class="text-gray-500">Has an lower case letter</div>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('noNumber'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('noNumber')
            }" class="text-gray-500">Has a number</div>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('noSpecialChar'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('noSpecialChar')
            }" class="text-gray-500">Has a special character</div>
            <div [ngClass]="{
              'text-green-500': !getControls.password.hasError('illegalChar'),
              'text-red-500': !getControls.password.untouched && getControls.password.hasError('illegalChar')
            }" class="text-gray-500">No illegal character</div>
          </article>

          <article class="mb-5">
            <h3 class="font-semibold">Repeat Password</h3>
            <div [ngClass]="{
              'text-green-500': !getControls.repeatPassword.hasError('required'),
              'text-red-500': !getControls.repeatPassword.untouched && getControls.repeatPassword.hasError('required')
            }" class="text-gray-500">Not empty</div>
            <div [ngClass]="{
              'text-green-500': !form.hasError('noMatch'),
              'text-red-500': !getControls.repeatPassword.untouched && form.hasError('noMatch')
            }" class="text-gray-500">Matches password</div>
          </article>
        </aside>

        <main class="mt-8 w-full flex flex-col md:col-span-4 order-1 md:order-2">
          <h1 class="md:mb-3 mb-9 text-center md:text-left">Sign Up</h1>
          <article class="md:mb-9 md:mt-0 mt-9 text-center md:text-left order-1 md:order-none">Already a Member? <a class="text-blue-500 font-semibold hover:text-blue-400" routerLink="/login">Log In</a></article>
          <form [formGroup]="form" class="form" (ngSubmit)="onSubmit()">
            <article class="form-element col-span-6">
              <label class="form-label" for="first_name">First Name</label>
              <input [ngClass]="{error: !getControls.firstName.untouched && getControls.firstName.errors}" class="form-input" formControlName="firstName" type="text" maxlength="30">
            </article>
            <article class="form-element col-span-6">
              <label class="form-label" for="last_name">Last Name</label>
              <input [ngClass]="{error: !getControls.lastName.untouched && getControls.lastName.errors}" class="form-input" formControlName="lastName" type="text" maxlength="30">
            </article>
            <article class="form-element col-span-12">
              <label class="form-label" for="email">Email</label>
              <input [ngClass]="{error: !getControls.email.untouched && getControls.email.errors}" class="form-input" formControlName="email" type="email">
            </article>
            <article class="form-element col-span-12">
              <label class="form-label" for="password">Password</label>
              <input [ngClass]="{error: !getControls.password.untouched && getControls.password.errors}" class="form-input" formControlName="password" type="password">
            </article>
            <article class="form-element col-span-12">
              <label class="form-label" for="repeatPassword">Repeat Password</label>
              <input [ngClass]="{error: !getControls.repeatPassword.untouched && (getControls.repeatPassword.errors || form.hasError('noMatch'))}" class="form-input" formControlName="repeatPassword" type="password">
            </article>
            <article class="form-control">
              <button type="submit" [disabled]="!form.valid" class="form-submit">Sign Up</button>
            </article>
          </form>
        </main>
      </section>
    </div>
  `
})
export class SignUpComponent implements OnInit {

  form = this.fb.nonNullable.group({
    "firstName": ["", [Validators.required, Validators.maxLength(30)]],
    "lastName": ["", [Validators.required, Validators.maxLength(30)]],
    "email": ["", [Validators.required, Validators.email]],
    "password": ["", passwordValidator()],
    "repeatPassword": ["", Validators.required],
  }, { validators: [repeatPasswordValidator("password", "repeatPassword")] });

  get getControls() {
    return this.form.controls;
  }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/pandaemonium']);
    }
  }

  onSubmit() {
    const user: User = this.form.getRawValue();
    this.authService.signup(user).subscribe();
  }
}
