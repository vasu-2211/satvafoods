import { Component } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router'; // ✅ add RouterModule
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar'; // if you are using standalone navbar

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar], // ✅ add RouterModule here
  templateUrl: './app.html'
})
export class App {

  showNavbar = true;

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showNavbar = !event.url.includes('/admin');
      }
    });
  }
}