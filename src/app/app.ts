import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  username = '';
  password = '';
  message = '';

  // ✔ Password must have UPPERCASE + lowercase + number
  validatePassword(pass: string): boolean {
    const upper = /[A-Z]/;
    const lower = /[a-z]/;
    const number = /[0-9]/;

    return upper.test(pass) && lower.test(pass) && number.test(pass);
  }

  // ✔ Login Function
  login() {
    if (this.username.trim() === '') {
      this.message = 'Please enter your username.';
      return;
    }

    if (!this.validatePassword(this.password)) {
      this.message = 'Password must contain uppercase, lowercase, and number!';
      return;
    }

    // ✔ Success Message
    this.message = `Welcome, ${this.username}!`;
  }

}