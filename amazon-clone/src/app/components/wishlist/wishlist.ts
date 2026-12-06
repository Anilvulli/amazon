import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { WishlistService } from '../../services/wishlist';
import { CartService } from '../../services/cart';
import { Auth } from '../../services/auth';
import { Product } from '../../models/product';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class Wishlist implements OnInit {

  products: Product[] = [];

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {

    if (!this.auth.isLoggedIn()) {
      alert('Please login to view your wishlist!');
      this.router.navigate(['/login']);
      return;
    }

    this.wishlistService.loadWishlist();

    this.wishlistService.wishlist$.subscribe(items => {
      this.products = items;
    });
  }

  removeProduct(id: number): void {
    this.wishlistService.removeFromWishlist(id);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.wishlistService.removeFromWishlist(product.id);
  }

  clearWishlist(): void {
    if (confirm('Are you sure you want to clear your wishlist?')) {
      this.wishlistService.clearWishlist();
    }
  }
}
