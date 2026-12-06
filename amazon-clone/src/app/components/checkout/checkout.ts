import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';

import { CartService, CartItem } from '../../services/cart';
import { OrderService } from '../../services/order';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {

  cartItems: CartItem[] = [];
  total = 0;
  placingOrder = false;
  isBuyNow = false;

  private readonly ADDRESS_KEY = 'amazon_address_';
  private readonly BUY_NOW_KEY = 'amazon_buy_now_';

  customer = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  };

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private auth: Auth,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      alert('Please login before checkout!');
      this.router.navigate(['/login']);
      return;
    }
    const user = this.auth.getCurrentUser();
    if (user) {
      this.customer.fullName = user.name;
      this.customer.email = user.email;
    }
    this.loadSavedAddress();
    this.route.queryParams.subscribe(params => {
      this.isBuyNow = params['buyNow'] === 'true';
      if (this.isBuyNow) {
        const userId = this.getUserId();
        const savedItem = userId
          ? localStorage.getItem(this.BUY_NOW_KEY + userId)
          : null;
        try {
          this.cartItems = savedItem
            ? JSON.parse(savedItem)
            : [];
        } catch {
          this.cartItems = [];
        }
      } else {
        this.cartService.loadCart();
        this.cartItems = this.cartService.getCartItems();
      }
      this.calculateTotal();
      if (this.cartItems.length === 0) {
        alert('No products available for checkout!');
        this.router.navigate(['/products']);
      }
    });
  }
  private getUserId(): number | null {
    const id = localStorage.getItem('amazon_current_user');
    return id ? Number(id) : null;
  }
  loadSavedAddress(): void {
    const userId = this.getUserId();
    if (!userId) return;
    const savedAddress = localStorage.getItem(
      this.ADDRESS_KEY + userId
    );
    if (!savedAddress) return;
    try {
      const address = JSON.parse(savedAddress);
      this.customer = {
        ...this.customer,
        phone: address.phone || '',
        address: address.address || '',
        city: address.city || '',
        pincode: address.pincode || ''
      };
    } catch (error) {
      console.error('Unable to load saved address:', error);
    }
  }
  saveAddress(): void {
    const userId = this.getUserId();
    if (!userId) return;
    const address = {
      phone: this.customer.phone.trim(),
      address: this.customer.address.trim(),
      city: this.customer.city.trim(),
      pincode: this.customer.pincode.trim()
    };

    localStorage.setItem(
      this.ADDRESS_KEY + userId,
      JSON.stringify(address)
    );
  }
  calculateTotal(): void {

    this.total = this.cartItems.reduce(
      (sum, item) =>
        sum + item.product.price * item.quantity,
      0
    );
  }
  placeOrder(): void {
    if (!this.auth.isLoggedIn()) {
      alert('Please login before placing an order!');
      this.router.navigate(['/login']);
      return;
    }
    if (this.cartItems.length === 0) {
      alert('No products available for checkout!');
      return;
    }
    if (
      !this.customer.fullName.trim() ||
      !this.customer.email.trim() ||
      !this.customer.phone.trim() ||
      !this.customer.address.trim() ||
      !this.customer.city.trim() ||
      !this.customer.pincode.trim()
    ) {
      alert('Please complete all delivery details!');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(this.customer.phone.trim())) {
      alert('Enter a valid 10-digit Indian mobile number!');
      return;
    }

    if (!/^\d{6}$/.test(this.customer.pincode.trim())) {
      alert('Enter a valid 6-digit PIN code!');
      return;
    }
    if (this.placingOrder) return;
    this.placingOrder = true;
    try {
      this.saveAddress();
      const order = this.orderService.placeOrder({
        customerName: this.customer.fullName.trim(),
        email: this.customer.email.trim(),
        phone: this.customer.phone.trim(),
        address: this.customer.address.trim(),
        city: this.customer.city.trim(),
        pincode: this.customer.pincode.trim(),
        items: this.cartItems.map(item => ({
          ...item,
          product: { ...item.product }
        })),

        total: this.total
      });
      const userId = this.getUserId();
      if (this.isBuyNow) {
        if (userId) {
          localStorage.removeItem(
            this.BUY_NOW_KEY + userId
          );
        }

      } else {
        this.cartService.clearCart();
      }
      this.cartItems = [];
      this.total = 0;
      alert(
        `Order placed successfully!\nOrder ID: ${order.id}`
      );
      this.router.navigate(['/orders']);
    } catch (error) {
      console.error('Order placement failed:', error);
      alert('Unable to place order. Please try again.');
    } finally {
      this.placingOrder = false;
    }
  }
}