import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  username: string | null = null;
  cartCount:number = 0;

  constructor(private router: Router, private http:HttpClient) {}

  ngOnInit(){
    this.username = localStorage.getItem("username");
    this.loadCartCount();
  }

  loadCartCount(){

    const userId = localStorage.getItem("userId");

    if(!userId) return;

    this.http.get<any[]>(`http://localhost:8081/api/cart/${userId}`)
    .subscribe(data=>{
      this.cartCount = data.length;
    });

  }

  logout(){

    localStorage.removeItem("userId");
    localStorage.removeItem("username");

    alert("Logged out successfully");

    window.location.reload();

    this.router.navigate(['/login']);
  }

}
