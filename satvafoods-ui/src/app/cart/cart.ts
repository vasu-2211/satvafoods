import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartItems:any[] = [];
  products:any[] = [];
  totalAmount:number = 0;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(){

    const userId = localStorage.getItem("userId");

    if(!userId){
      alert("Please login first");
      this.router.navigate(['/login']);
      return;
    }

    this.loadProducts();
    this.loadCart(userId);

  }

  loadCart(userId:any){

    this.http.get<any[]>("http://localhost:8081/api/cart/" + userId)
    .subscribe(data=>{
      this.cartItems = data;
      this.calculateTotal();
    });

  }

  loadProducts(){

    this.http.get<any[]>("http://localhost:8081/api/products")
    .subscribe(data=>{
      this.products = data;
      this.calculateTotal();
    });

  }

  getProduct(productId:number){
    return this.products.find(p => p.id === productId);
  }

  calculateTotal(){

    this.totalAmount = 0;

    this.cartItems.forEach(item => {

      const product = this.getProduct(item.productId);

      if(product){
        this.totalAmount += product.price * item.quantity;
      }

    });

  }

  removeItem(cartId:number){

    const userId = localStorage.getItem("userId");

    this.http.delete(
      "http://localhost:8081/api/cart/" + cartId,
      { responseType: 'text' }
    ).subscribe({

      next: () => {

        alert("Item removed from cart");

        this.loadCart(userId);

      },

      error: (err) => {

        console.error(err);

        alert("Remove failed");

      }

    });

  }

  placeOrder(){

    const userId = localStorage.getItem("userId");

    this.http.post("http://localhost:8081/api/orders/place/" + userId, {})
    .subscribe(()=>{

      alert("Order placed successfully");

      this.loadCart(userId);

      this.totalAmount = 0;

    });

  }
  increase(item:any){

  const newQuantity = item.quantity + 1;

  this.http.put(
    "http://localhost:8081/api/cart/update/" + item.id + "?quantity=" + newQuantity,
    {}
  ).subscribe(()=>{

    item.quantity = newQuantity;
    this.calculateTotal();

  });

}


decrease(item:any){

  if(item.quantity <= 1) return;

  const newQuantity = item.quantity - 1;

  this.http.put(
    "http://localhost:8081/api/cart/update/" + item.id + "?quantity=" + newQuantity,
    {}
  ).subscribe(()=>{

    item.quantity = newQuantity;
    this.calculateTotal();

  });

}


}
