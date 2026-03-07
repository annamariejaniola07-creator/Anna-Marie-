import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {

  email: string = '';
  password: string = '';
  errorMsg: string = '';

  apiUrl = 'http://localhost:3000/users';

  constructor(private router: Router, private http: HttpClient) {}

  login() {

    this.http
      .get<any[]>(`${this.apiUrl}?email=${this.email}&password=${this.password}`)
      .subscribe((users) => {

        if (users.length > 0) {

          this.errorMsg = '';
          localStorage.setItem('user', JSON.stringify(users[0]));

          this.router.navigate(['/layout']);

        } else {

          this.errorMsg = 'Invalid email or password!';

        }

      });

  }

}