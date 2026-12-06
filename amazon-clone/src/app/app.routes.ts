import { Routes } from '@angular/router';
import { Wishlist } from './components/wishlist/wishlist';
import { Home } from './components/home/home';
import { ProductList } from './components/product-list/product-list';
import { ProductDetails } from './components/product-details/product-details';
import { Cart } from './components/cart/cart';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Checkout } from './components/checkout/checkout';
import { Orders } from './components/orders/orders';
import { Admin } from './components/admin/admin';
import { ForgotPassword } from './components/forgot-password/forgot-password';

import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'products',
    component: ProductList
  },

  {
    path: 'product/:id',
    component: ProductDetails
  },

  {
    path: 'cart',
    component: Cart
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'forgot-password',
    component: ForgotPassword
  },

  {
    path: 'checkout',
    component: Checkout
  },

  {
    path: 'orders',
    component: Orders
  },

  {
    path: 'admin',
    component: Admin,
    canActivate: [adminGuard]
  },
   {
    path: 'wishlist', 
    component: Wishlist
  },
 {
    path: '**',
    redirectTo: 'products'
  },
];