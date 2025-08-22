import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [CommonModule, LoginComponent, SignupComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'task';
  showLogin = true;
  showAuthComponents = true;

  constructor(private router: Router) {}

  ngOnInit() {
    // Listen to router events to determine when to show auth components
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      // Show auth components only on the root path
      this.showAuthComponents = event.url === '/';
    });

    // Check initial route
    this.showAuthComponents = this.router.url === '/';
  }

  toggleToSignup() {
    this.showLogin = false;
  }

  toggleToLogin() {
    this.showLogin = true;
  }
}
