import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class Orders {

  orders:any[] = [];

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(){

  const userId = localStorage.getItem("userId");

  if(!userId){
    alert("Please login first");
    this.router.navigate(['/login']);
    return;
  }

  this.loadOrders(userId);

}

  loadOrders(userId:any){

  this.http.get<any[]>("http://localhost:8081/api/orders/user/" + userId)
  .subscribe(data=>{
    this.orders = data;
  });

}
cancelOrder(orderId:number){

  
  const userId = localStorage.getItem("userId");

  this.http.put(
    "http://localhost:8081/api/orders/cancel/" + orderId,
    {},
    { responseType: 'text' }   // important fix
  ).subscribe({

    next: () => {

      alert("Order cancelled successfully");

      this.loadOrders(userId);

    },

    error: (err) => {

      console.error(err);

      alert("Cancel failed");

    }

  });

}

}