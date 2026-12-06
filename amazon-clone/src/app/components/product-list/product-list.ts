import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { Productservice } from '../../services/productservice';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchText: string = '';
  selectedCategory: string = 'All';
  sortOption: string = '';
  minRating: number = 0;
  categories: string[] = [
    'All',
    'Mobiles',
    'Electronics',
    'Fashion',
    'Computer',
    'Beauty',
    'Home & Kitchen',
    'Sports',
    'Accessories',
  ];
  constructor(
    private productservice: Productservice,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.products = this.productservice.getproducts();

    this.route.queryParamMap.subscribe(params => {
      this.searchText = params.get('search') || '';
      this.applyFilters();
    });
  }
  applyFilters(): void {
    let result = [...this.products];
    if (this.searchText.trim()) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(
          this.searchText.toLowerCase().trim()
        )
      );
    }
    if (this.selectedCategory !== 'All') {
      result = result.filter(product =>
        product.category === this.selectedCategory
      );
    }
    if (this.minRating > 0) {
      result = result.filter(product =>
        product.rating >= this.minRating
      );
    }
    if (this.sortOption === 'low') {
      result.sort((a, b) => a.price - b.price);
    }
    if (this.sortOption === 'high') {
      result.sort((a, b) => b.price - a.price);
    }
    this.filteredProducts = result;
  }
  searchProducts(): void {
    this.applyFilters();
  }
  filterCategory(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
  }
  sortProducts(): void {
    this.applyFilters();
  }
  filterRating(): void {
    this.applyFilters();
  }
  clearFilters(): void {
    this.searchText = '';
    this.selectedCategory = 'All';
    this.sortOption = '';
    this.minRating = 0;
    this.applyFilters();
  }
}
