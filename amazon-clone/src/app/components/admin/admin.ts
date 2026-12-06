import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { Productservice } from '../../services/productservice';
import { OrderService } from '../../services/order';
import { Order } from '../../models/order';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit {
  totalProducts = 0;
  totalOrders = 0;
  totalSales = 0;
  products: Product[] = [];
  orders: Order[] = [];
  isEditing = false;
  productForm: Product = this.emptyProduct();
  constructor(
    private productService: Productservice,
    private orderService: OrderService
  ) {}
  ngOnInit(): void {
    this.loadProducts();
    this.loadOrders();
  }
  emptyProduct(): Product {
    return {
      id: 0,
      name: '',
      category: '',
      price: 0,
      oldPrice: 0,
      rating: 0,
      image: '',
      description: ''
    };
  }
  loadDashboard(): void {
    this.totalProducts = this.products.length;
    this.totalOrders = this.orders.length;
    this.totalSales = this.orders
      .filter(order =>
        order.status !== 'Cancelled'
      )
      .reduce(
        (sum, order) => sum + order.total,
        0
      );
  }
  loadProducts(): void {
    this.products = [
      ...this.productService.getproducts()
    ];
    this.loadDashboard();
  }
  loadOrders(): void {
    this.orders = [
      ...this.orderService.getAllOrdersForAdmin()
    ];
    this.loadDashboard();
  }
  saveProduct(): void {
    if (this.isEditing) {
      this.productService.updateProduct(this.productForm);
      alert('Product updated successfully!');
    } else {
      this.productService.addProduct(this.productForm);
      alert('Product added successfully!');
    }
    this.cancelEdit();
    this.loadProducts();
  }
  editProduct(product: Product): void {
    this.productForm = { ...product };
    this.isEditing = true;

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id);
      this.loadProducts();
      alert('Product deleted successfully!');
    }
  }
  cancelEdit(): void {
    this.productForm = this.emptyProduct();
    this.isEditing = false;
  }
  updateOrderStatus(
    id: number,
    event: Event
  ): void {
    const status = (
      event.target as HTMLSelectElement
    ).value as Order['status'];
    this.orderService.updateOrderStatus(id, status);
    this.loadOrders();
    alert('Order status updated successfully!');
  }
  cancelOrder(id: number): void {
    if (confirm('Are you sure you want to cancel this order?')) {
      this.orderService.cancelOrder(id);
      this.loadOrders();
      alert('Order cancelled successfully!');
    }
  }
}