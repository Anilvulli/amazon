import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';
export interface CartItem {
  product: Product;
  quantity: number;
}
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject =
    new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();
  private cartCountSubject =
    new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();
  private readonly CART_KEY = 'amazon_cart_';
  constructor() {
    this.loadCart();
  }
  private getUserId(): number | null {
    const id = localStorage.getItem('amazon_current_user');

    return id ? Number(id) : null;
  }
  loadCart(): void {
    const userId = this.getUserId();
    if (!userId) {
      this.cartItemsSubject.next([]);
      this.cartCountSubject.next(0);
      return;
    }
    const savedCart = localStorage.getItem(
      this.CART_KEY + userId
    );
    try {
      const items: CartItem[] = savedCart
        ? JSON.parse(savedCart)
        : [];
      this.updateCart(items);
    } catch {
      this.updateCart([]);
    }
  }
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }
  addToCart(product: Product): void {
    if (!this.getUserId()) {
      alert('Please login to add products to your cart!');
      return;
    }
    const items = this.getCartItems().map(item => ({
      ...item
    }));
    const existingItem = items.find(
      item => item.product.id === product.id
    );
    if (existingItem) {
      existingItem.quantity++;
    } else {
      items.push({
        product,
        quantity: 1
      });
    }
    this.updateCart(items);
  }
  increaseQuantity(id: number): void {
    if (!this.getUserId()) return;
    const items = this.getCartItems().map(item => ({
      ...item,
      quantity: item.product.id === id
        ? item.quantity + 1
        : item.quantity
    }));
    this.updateCart(items);
  }
  decreaseQuantity(id: number): void {
    if (!this.getUserId()) return;
    const items = this.getCartItems()
      .map(item => ({
        ...item,
        quantity: item.product.id === id
          ? item.quantity - 1
          : item.quantity
      }))
      .filter(item => item.quantity > 0);
    this.updateCart(items);
  }
  removeFromCart(id: number): void {
    if (!this.getUserId()) return;
    const items = this.getCartItems().filter(
      item => item.product.id !== id
    );
    this.updateCart(items);
  }
  clearCart(): void {
    if (!this.getUserId()) return;

    this.updateCart([]);
  }
  private updateCart(items: CartItem[]): void {
    const userId = this.getUserId();
    this.cartItemsSubject.next(items);
    const count = items.reduce(
      (total, item) => total + item.quantity,
      0
    );
    this.cartCountSubject.next(count);
    if (userId) {
      localStorage.setItem(
        this.CART_KEY + userId,
        JSON.stringify(items)
      );
    }
  }
}