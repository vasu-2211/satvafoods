import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  totalUsers = 0;
  totalProducts = 0;
  totalOrders = 0;

  orders: any[] = [];

  pieChart: any;
  barChart: any;

  constructor(private http: HttpClient, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {

    // ✅ USERS
    this.http.get<any[]>('http://localhost:8081/admin/users')
      .subscribe({
        next: (data) => {
          this.totalUsers = data.length;
          this.cd.detectChanges(); // 🔥 update UI immediately
        },
        error: (err) => console.error(err)
      });

    // ✅ PRODUCTS
    this.http.get<any[]>('http://localhost:8081/api/products')
      .subscribe({
        next: (data) => {
          this.totalProducts = data.length;
          this.cd.detectChanges();
        },
        error: (err) => console.error(err)
      });

    // ✅ ORDERS
    this.http.get<any[]>('http://localhost:8081/admin/orders')
      .subscribe({
        next: (data) => {
          this.totalOrders = data.length;
          this.orders = data;

          this.cd.detectChanges(); // 🔥 important

          // 🔥 delay for chart rendering
          setTimeout(() => {
            this.createPieChart();
            this.createBarChart();
          }, 100);
        },
        error: (err) => console.error(err)
      });
  }

  createPieChart() {

    if (this.pieChart) {
      this.pieChart.destroy();
    }

    const placed = this.orders.filter(o => o.status === 'PLACED').length;
    const shipped = this.orders.filter(o => o.status === 'SHIPPED').length;
    const delivered = this.orders.filter(o => o.status === 'DELIVERED').length;
    const cancelled = this.orders.filter(o => o.status === 'CANCELLED').length;

    this.pieChart = new Chart("orderChart", {
      type: 'pie',
      data: {
        labels: ['PLACED', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
        datasets: [{
          data: [placed, shipped, delivered, cancelled],
          backgroundColor: ['orange', '#3498db', '#27ae60', 'red']
        }]
      }
    });
  }

  createBarChart() {

    if (this.barChart) {
      this.barChart.destroy();
    }

    const placed = this.orders.filter(o => o.status === 'PLACED').length;
    const shipped = this.orders.filter(o => o.status === 'SHIPPED').length;
    const delivered = this.orders.filter(o => o.status === 'DELIVERED').length;
    const cancelled = this.orders.filter(o => o.status === 'CANCELLED').length;

    this.barChart = new Chart("barChart", {
      type: 'bar',
      data: {
        labels: ['PLACED', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
        datasets: [{
          label: 'Orders Count',
          data: [placed, shipped, delivered, cancelled],
          backgroundColor: ['orange', '#3498db', '#27ae60', 'red']
        }]
      }
    });
  }
}