import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { map, Observable } from 'rxjs';
import { CartService, CartItem } from '../../services/cart';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  cartItems$!: Observable<CartItem[]>;
  total$!: Observable<number>;
  constructor(
    private cartService: CartService
  ) {
    this.cartItems$ = this.cartService.cartItems$;
    this.total$ = this.cartItems$.pipe(
      map(items =>
        items.reduce(
          (total, item) =>
            total + (item.product.price * item.quantity),
          0
        )
      )
    );
  }
  increaseQuantity(id: number): void {
    this.cartService.increaseQuantity(id);
  }
  decreaseQuantity(id: number): void {
    this.cartService.decreaseQuantity(id);
  }
  removeProduct(id: number): void {
    this.cartService.removeFromCart(id);
  }
  clearCart(): void {
    this.cartService.clearCart();
  }
}