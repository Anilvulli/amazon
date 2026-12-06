import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Productservice } from '../../services/productservice';
import { Product } from '../../models/product';
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: Product[] = [];
  constructor(private productservice:Productservice){}
  ngOnInit(): void {
    this.products = this.productservice.getproducts();
}
}