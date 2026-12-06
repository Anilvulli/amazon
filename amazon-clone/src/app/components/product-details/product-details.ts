import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Productservice } from '../../services/productservice';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';
import { WishlistService } from '../../services/wishlist';
import { Auth } from '../../services/auth';
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  product: Product | undefined;
  constructor(
    private route: ActivatedRoute,
    private productservice: Productservice,
    private wishlistService: WishlistService,
    private router: Router,
    private auth: Auth,
    private cartService: CartService
  ) {}
  ngOnInit(): void {
    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );
    this.product =
      this.productservice.getProductById(id);
  }
  addToCart(): void {
    if (!this.product) {
      console.error('Product not found!');
      return;
    }
    this.cartService.addToCart(this.product);
    alert('Product added to cart successfully!');
  }
buyNow(): void {

  if (!this.auth.isLoggedIn()) {
    alert('Please login first!');
    this.router.navigate(['/login']);
    return;
  }

  if (!this.product) {
    return;
  }
  const buyNowItem = {
    product: this.product,
    quantity: 1
  };

  localStorage.setItem(
    'amazon_buy_now_' + localStorage.getItem('amazon_current_user'),
    JSON.stringify([buyNowItem])
  );

  this.router.navigate(['/checkout'], {
    queryParams: { buyNow: true }
  });
}
addToWishlist(): void {
  if (!this.auth.isLoggedIn()) {
    alert('Please login first!');
    this.router.navigate(['/login']);
    return;
  }

  if (this.product) {
    this.wishlistService.addToWishlist(this.product);
  }
}
}