import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];
  filteredOrders: any[] = [];   // ✅ for filtering
  selectedStatus: string = '';  // ✅ dropdown filter
  

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  // 🔹 LOAD ORDERS
  loadOrders() {
    this.http.get<any[]>('http://localhost:8081/admin/orders')
      .subscribe(data => {
        this.orders = data;
        this.filteredOrders = data; // ✅ important
      });
  }

  // 🔹 FILTER ORDERS
  filterOrders() {

    if (!this.selectedStatus) {
      this.filteredOrders = this.orders;
    } else {
      this.filteredOrders = this.orders.filter(o =>
        o.status === this.selectedStatus
      );
    }
  }

  // 🔹 UPDATE STATUS
  updateStatus(id: number, status: string) {
    if (!status) return;

    this.http.put(`http://localhost:8081/admin/order/${id}?status=${status}`, {})
      .subscribe(() => {
        alert("Order updated");
        this.loadOrders();
      });
  }
  currentPage: number = 1;
itemsPerPage: number = 5;

getPaginatedOrders() {
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  return this.filteredOrders.slice(start, end);
}

nextPage() {
  if (this.currentPage * this.itemsPerPage < this.filteredOrders.length) {
    this.currentPage++;
  }
}

prevPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}
}