import { NgClass } from '@angular/common';
import { RouterLinkWithHref } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [NgClass, RouterLinkWithHref, ReactiveFormsModule],
  template: `
    <div class="container w-full h-full flex flex-col items-center mx-auto">
      <div class="w-full max-w-md mt-24 flex flex-col">
        <h1 class="mb-9 text-center md:text-left">Log in</h1>
        <form [formGroup]="form" class="form" (ngSubmit)="onSubmit()">
          <div class="col-span-12 form-element">
            <label class="form-label" for="email">Email</label>
            <input
              [ngClass]="{error: !getControls.email.untouched && getControls.email.errors}"
              formControlName="email"
              class="form-input"
              type="email">
          </div>
          <div class="col-span-12 form-element">
            <label class="form-label" for="password">Password</label>
            <input
              [ngClass]="{error: !getControls.password.untouched && getControls.password.errors}"
              formControlName="password"
              class="form-input"
              type="password">
          </div>

          <div class="md:mt-0 mt-9 text-center md:text-left order-1 md:order-none col-span-12">New to Zoorayteam? <a class="text-blue-500 font-semibold hover:text-blue-400" routerLink="/signup">Sign Up</a></div>
          <div class="form-control">
            <button type="submit" [disabled]="!form.valid" class="form-submit">Log in</button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LogInComponent implements OnInit {

  form = this.fb.nonNullable.group({
    'email': ['', [Validators.required, Validators.email]],
    'password': ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) { }

  get getControls() {
    return this.form.controls;
  }

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/pandaemonium']);
    }
  }

  onSubmit() {
    const { email, password } = this.form.getRawValue();
    this.authService.login(email, password).subscribe();
  }
}
