import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';
import { Observable } from 'rxjs';

import { CartService } from '../../services/cart';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  searchText: string = '';

  cartCount$: Observable<number>;

  constructor(
    private router: Router,
    private cartService: CartService,
    public auth: Auth
  ) {
    this.cartCount$ = this.cartService.cartCount$;
  }

  logout(): void {
  this.auth.logout();
  this.cartService.loadCart();
  alert('Logged out successfully!');
  this.router.navigate(['/login']);
  }

  searchProducts(): void {
    const search = this.searchText.trim();

    if (search) {
      this.router.navigate(['/products'], {
        queryParams: {
          search: search
        }
      });
    } else {
      this.router.navigate(['/products']);
    }
  }
}