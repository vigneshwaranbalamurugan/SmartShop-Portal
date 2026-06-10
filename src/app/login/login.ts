import { Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LoginModel } from '../models/login.model';
import { LoginApiService } from '../services/login.api.services';
import { AuthService } from '../services/auth.service';
import { form, minLength, required, FormField } from '@angular/forms/signals';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginModel=signal(new LoginModel);
  progress=signal(false);
  auth = inject(AuthService);

  constructor(private loginApiService:LoginApiService, private router: Router){

  }

  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/products']);
    }
  }
  
  loginForm = form(this.loginModel,(path)=>{
    required(path.username, {message:"Username is required"});
    minLength(path.username, 4, {message:"Username must be at least 4 characters long"});
    required(path.password, {message:"Password is required"});
   
  });
  handleLoginClick() {
  if (this.loginForm().invalid()) {
    alert("Please fix the errors in the form before submitting.");
    return;
  }

  this.progress.set(true);

  this.loginApiService.loginApiCall(this.loginModel()).subscribe({
    next: (response: any) => {
      console.log("Login successful", response);
      alert("Login successful!");
      // Store tokens
      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);

      this.auth.fetchProfile();
      this.router.navigate(['/dashboard']);
      this.progress.set(false);

    },
    error: (error) => {
      console.error("Login failed", error);
      alert("Login failed. Please try again.");
      this.progress.set(false);
    }
  });
}
}
