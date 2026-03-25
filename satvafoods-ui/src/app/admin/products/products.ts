import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {

  products: any[] = [];

  product = {
    name: '',
    category: '',
    price: 0,
    description: '',
    stock: 0
  };

  selectedFile: File | null = null;

  isEdit = false;
  editId: number | null = null;
  currentPage: number = 1;
itemsPerPage: number = 5;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadProducts();
  }

  // ✅ LOAD PRODUCTS
  loadProducts() {
    this.http.get<any[]>('http://localhost:8081/api/products')
      .subscribe(data => {
        this.products = data;
      });
  }

  // ✅ FILE SELECT
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // ✅ ADD / UPDATE
  saveProduct() {

    if (!this.product.name || !this.product.category) {
      alert("Please fill all required fields");
      return;
    }

    // 🔥 ADD PRODUCT (WITH IMAGE)
    if (!this.isEdit) {

      const formData = new FormData();

      formData.append("name", this.product.name);
      formData.append("category", this.product.category);
      formData.append("price", this.product.price.toString());
      formData.append("description", this.product.description);
      formData.append("stock", this.product.stock.toString());

      if (this.selectedFile) {
        formData.append("file", this.selectedFile); // ✅ must match backend
      }

      this.http.post('http://localhost:8081/admin/product', formData)
        .subscribe({
          next: () => {
            alert("Product added");
            this.resetForm();
            this.loadProducts();
          },
          error: () => alert("Error adding product")
        });

    } 
    else {
      // 🔥 UPDATE PRODUCT (WITHOUT IMAGE)
      this.http.put(`http://localhost:8081/admin/product/${this.editId}`, this.product)
        .subscribe({
          next: () => {
            alert("Product updated");
            this.resetForm();
            this.loadProducts();
          },
          error: () => alert("Error updating product")
        });
    }
  }

  // ✅ EDIT
  editProduct(p: any) {
    this.product = {
      name: p.name,
      category: p.category,
      price: p.price,
      description: p.description,
      stock: p.stock
    };
    this.isEdit = true;
    this.editId = p.id;
  }

  // ✅ DELETE
  deleteProduct(id: number) {
    if (confirm("Are you sure to delete?")) {
      this.http.delete(`http://localhost:8081/admin/product/${id}`)
        .subscribe(() => {
          alert("Deleted successfully");
          this.loadProducts();
        });
    }
  }

  // ✅ RESET
  resetForm() {
    this.product = {
      name: '',
      category: '',
      price: 0,
      description: '',
      stock: 0
    };
    this.selectedFile = null;
    this.isEdit = false;
    this.editId = null;
  }
  getPaginatedProducts() {
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  return this.products.slice(start, end);
}
nextPage() {
  if (this.currentPage * this.itemsPerPage < this.products.length) {
    this.currentPage++;
  }
}

prevPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}
}