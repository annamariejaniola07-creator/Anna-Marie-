import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  email: string = '';
  password: string = '';
  errorMsg: string = '';

  constructor(private router: Router) {} // Inject Router

  login() {
    if (this.email === 'ann' && this.password === '123') {
      this.errorMsg = '';
      // Navigate to layout/dashboard
      this.router.navigate(['/layout']);
    } else {
      this.errorMsg = 'Invalid email or password!';
    }
  }
}