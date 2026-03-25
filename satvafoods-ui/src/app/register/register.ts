import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  user = {
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  register(){

    this.http.post("http://localhost:8081/api/users/register", this.user)
    .subscribe(() => {

      alert("Registration successful");

      this.router.navigate(['/login']);

    }, () => {
      alert("Registration failed");
    });

  }

}