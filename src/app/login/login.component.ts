import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginModel, AuthResponse } from '../user.model';
import { UserService } from '../user.service';
import { Router } from '@angular/router';
import { ToDoListComponent } from '../to-do-list/to-do-list.component';
import { ToDoListService } from '../to-do-list/to-do-list.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  @Output() switchToSignup = new EventEmitter<void>();

  loginObj: LoginModel = {
    email: "",
    password: ""
  };

  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private userService: UserService, private router: Router) {}

  onSubmit() {
    this.onLogin();
  }

  onLogin() {
    if (!this.loginObj.email || !this.loginObj.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.userService.authenticateUser(this.loginObj.email,this.loginObj.password).subscribe({
      next: (response: AuthResponse) => {
        this.isLoading = false;
        this.userService.user_id = response.user?.id;
        console.log('Full response from backend:', response);
        
        if (response) {
          alert(`Welcome ${response.user?.email}! Login successful.`);
          console.log('Login successful:', response.user);
          this.router.navigate(['/MYSTORE']);
        } else {
          
          console.log('Login failed:');
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Login error:', error);
        if (error.status === 0) {
          // Network error (server not reachable)
          this.errorMessage = 'Unable to connect to the server. Please check your internet connection.';
        } else if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else if (error.message) {
          this.errorMessage = error.message;
        } else {
          this.errorMessage = 'Login failed. Please check your credentials and try again.';
        }
      }
    });
  }

  clearError() {
    this.errorMessage = '';
  }

  goToSignup() {
    this.switchToSignup.emit();
  }
}
