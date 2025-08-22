import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SignupModel, AuthResponse } from '../user.model';
import { UserService } from '../user.service';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  @Output() backToLogin = new EventEmitter<void>();

  signupObj: SignupModel = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  acceptTerms: boolean = false;
  errorMessage: string = '';
  isLoading: boolean = false;
  passwordMismatch: boolean = false;

  constructor(private userService: UserService) {}

  onSubmit() {
    if (this.validateForm()) {
      this.onSignup();
    }
  }

  validateForm(): boolean {
    this.errorMessage = '';
    this.passwordMismatch = false;

    // Check for password mismatch first
    if (this.signupObj.password !== this.signupObj.confirmPassword) {
      this.passwordMismatch = true;
      return false;
    }

    // Check for empty fields
    if (!this.signupObj.fullName.trim()) {
      this.errorMessage = 'Full name is required.';
      return false;
    }

    if (!this.signupObj.email.trim()) {
      this.errorMessage = 'Email is required.';
      return false;
    }

    if (!this.signupObj.password.trim()) {
      this.errorMessage = 'Password is required.';
      return false;
    }

    if (!this.signupObj.confirmPassword.trim()) {
      this.errorMessage = 'Confirm password is required.';
      return false;
    }

    // Check terms acceptance
    if (!this.acceptTerms) {
      this.errorMessage = 'Please accept the terms and conditions.';
      return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.signupObj.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return false;
    }

    // Validate password length
    if (this.signupObj.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long.';
      return false;
    }

    return true;
  }

  onSignup() {
    this.isLoading = true;
    this.errorMessage = '';

    // Directly attempt to register the user
    // Let the backend handle duplicate email checks
    this.userService
      .registerUser(
        this.signupObj.fullName,
        this.signupObj.email,
        this.signupObj.password
      )
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          alert(`Account created successfully for ${this.signupObj.fullName}!`);
          console.log('Signup successful:', response);
          this.resetForm();
          this.goBackToLogin();
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Signup failed:', error);

          // Check if the error is specifically about a duplicate email
          if (
            error.error &&
            error.error.message &&
            (error.error.message.includes('already exists') ||
              error.error.message.includes('duplicate') ||
              (error.error.message.includes('email') &&
                error.error.message.includes('exist')))
          ) {
            this.errorMessage = 'An account with this email already exists.';
          } else if (error.error && error.error.message) {
            this.errorMessage = error.error.message;
          } else if (error.message) {
            this.errorMessage = error.message;
          } else {
            this.errorMessage = 'Signup failed. Please try again.';
          }
        },
      });
  }

  clearError() {
    this.errorMessage = '';
    // Don't set passwordMismatch here, it should be checked during validation
  }

  goBackToLogin() {
    this.backToLogin.emit();
  }

  resetForm() {
    this.signupObj = {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    };
    this.acceptTerms = false;
    this.errorMessage = '';
    this.passwordMismatch = false;
  }
}
