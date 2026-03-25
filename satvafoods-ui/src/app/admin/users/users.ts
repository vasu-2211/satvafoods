import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // ✅ IMPORTANT

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],   // ✅ add FormsModule
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UsersComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];   // ✅ for search
  searchText: string = '';     // ✅ search input

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // 🔹 LOAD USERS
  loadUsers() {
    this.http.get<any[]>('http://localhost:8081/admin/users')
      .subscribe(data => {
        this.users = data;
        this.filteredUsers = data; // ✅ important for search
      });
  }

  // 🔹 SEARCH USERS
  searchUsers() {

    const keyword = this.searchText.toLowerCase();

    this.filteredUsers = this.users.filter(u =>
      u.name.toLowerCase().includes(keyword) ||
      u.email.toLowerCase().includes(keyword) ||
      u.phone.toLowerCase().includes(keyword) ||
      u.address.toLowerCase().includes(keyword) ||
      u.role.toLowerCase().includes(keyword)
    );
  }

  // 🔹 DELETE USER
  deleteUser(id: number) {
    if (confirm("Delete this user?")) {
      this.http.delete(`http://localhost:8081/admin/user/${id}`)
        .subscribe(() => {
          alert("User deleted");
          this.loadUsers(); // refresh
        });
    }
  }
  currentPage: number = 1;
itemsPerPage: number = 5;

getPaginatedUsers() {
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  return this.filteredUsers.slice(start, end);
}

nextPage() {
  if (this.currentPage * this.itemsPerPage < this.filteredUsers.length) {
    this.currentPage++;
  }
}

prevPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}
}