import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any[] = [];
  filteredProducts: any[] = [];
  searchText: string = '';

  constructor(
  private http: HttpClient,
  private router: Router,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
  this.loadProducts();
}

  // ✅ LOAD PRODUCTS
 loadProducts() {
  this.http.get<any[]>("http://localhost:8081/api/products")
    .subscribe({
      next: (data) => {
        console.log("API DATA:", data);

        this.products = data || [];
        this.filteredProducts = [...this.products];

        // 🔥 FORCE UI UPDATE (FINAL FIX)
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Error loading products:", err);
      }
    });
}

  // ✅ IMAGE HANDLER
  getImageUrl(image: string): string {

    const localImages = ['honey.jpg', 'almonds.jpg', 'ghee.jpg', 'jaggery.jpg', 'turmeric.jpg'];

    if (image && localImages.includes(image)) {
      return 'assets/images/' + image;
    }

    return image ? 'http://localhost:8081/images/' + image : 'assets/images/default.png';
  }

  // ✅ SEARCH
  searchProducts() {
    const keyword = this.searchText.toLowerCase();

    this.filteredProducts = this.products.filter(p =>
      p.name?.toLowerCase().includes(keyword) ||
      p.category?.toLowerCase().includes(keyword) ||
      p.description?.toLowerCase().includes(keyword)
    );
  }

  // ✅ ADD TO CART
  addToCart(productId: number) {

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      this.router.navigate(['/login']);
      return;
    }

    this.http.post("http://localhost:8081/api/cart/add", {
      userId: userId,
      productId: productId,
      quantity: 1
    }).subscribe({
      next: () => {
        alert("Added to cart");
        window.location.reload();
      },
      error: () => {
        alert("Error adding to cart");
      }
    });
  }
}