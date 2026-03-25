import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}
login() {

  const loginData = {
    email: this.email,
    password: this.password
  };

  this.http.post<any>("http://localhost:8081/api/users/login", loginData)
    .subscribe({
      next: (res) => {

        // ✅ STORE DATA
        localStorage.setItem("userId", res.id);
        localStorage.setItem("username", res.name);
        localStorage.setItem("role", res.role); // 🔥 IMPORTANT

        // 🔥 ROLE BASED REDIRECT
        if (res.role === 'ADMIN') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/products']);
        }

      },
      error: () => {
        alert("Invalid email or password ❌");
      }
    });
}

}