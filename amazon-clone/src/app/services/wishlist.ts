import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private readonly WISHLIST_KEY = 'amazon_wishlist_';

  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  wishlist$ = this.wishlistSubject.asObservable();

  constructor() {
    this.loadWishlist();
  }

  private getUserId(): number | null {
    const id = localStorage.getItem('amazon_current_user');
    return id ? Number(id) : null;
  }

  loadWishlist(): void {
    const userId = this.getUserId();

    if (!userId) {
      this.wishlistSubject.next([]);
      return;
    }

    try {
      const saved = localStorage.getItem(
        this.WISHLIST_KEY + userId
      );

      this.wishlistSubject.next(
        saved ? JSON.parse(saved) : []
      );
    } catch {
      this.wishlistSubject.next([]);
    }
  }

  getWishlist(): Product[] {
    return this.wishlistSubject.value;
  }

  addToWishlist(product: Product): void {
    const userId = this.getUserId();

    if (!userId) {
      alert('Please login to add products to wishlist!');
      return;
    }

    const items = this.getWishlist();

    if (items.some(item => item.id === product.id)) {
      alert('Product already exists in wishlist!');
      return;
    }

    const updated = [...items, product];

    this.saveWishlist(updated);
    alert('Product added to wishlist!');
  }

  removeFromWishlist(id: number): void {
    const updated = this.getWishlist().filter(
      item => item.id !== id
    );

    this.saveWishlist(updated);
  }

  isInWishlist(id: number): boolean {
    return this.getWishlist().some(
      item => item.id === id
    );
  }

  clearWishlist(): void {
    this.saveWishlist([]);
  }

  private saveWishlist(items: Product[]): void {
    const userId = this.getUserId();

    if (!userId) return;

    localStorage.setItem(
      this.WISHLIST_KEY + userId,
      JSON.stringify(items)
    );

    this.wishlistSubject.next(items);
  }
}
