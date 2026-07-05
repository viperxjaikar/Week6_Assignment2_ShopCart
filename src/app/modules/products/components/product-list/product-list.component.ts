import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../../../models/app.models';
import { ProductService } from '../../../../services/product.service';
import { CartStateService } from '../../../../state/cart-state.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="products-page">
      <h2>🛍️ Products</h2>
      <div class="filters">
        <input type="text" [(ngModel)]="searchTerm" placeholder="Search products..." class="search" />
        <select [(ngModel)]="categoryFilter" class="filter">
          <option value="">All Categories</option>
          <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
        </select>
      </div>

      <div class="product-grid">
        <div *ngFor="let product of filteredProducts" class="product-card">
          <h3>{{ product.name }}</h3>
          <p class="desc">{{ product.description }}</p>
          <p class="price">₹{{ product.price | number }}</p>
          <p class="stock" [class.low]="product.stock < 5">Stock: {{ product.stock }}</p>
          <div class="card-actions">
            <button (click)="addToCart(product)" class="btn btn-cart" [disabled]="product.stock === 0">
              {{ product.stock === 0 ? 'Out of Stock' : 'Add to Cart' }}
            </button>
            <a [routerLink]="['/products', product.id]" class="btn btn-view">View</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .products-page { padding: 20px; }
    .filters { display: flex; gap: 15px; margin: 15px 0; flex-wrap: wrap; }
    .search { padding: 10px; border: 1px solid #ddd; border-radius: 5px; flex: 1; min-width: 200px; font-size: 1rem; }
    .filter { padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
    .product-card { background: white; border-radius: 10px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); text-align: center; transition: transform 0.2s; }
    .product-card:hover { transform: translateY(-3px); }
    .product-image { font-size: 3rem; margin-bottom: 10px; }
    .product-card h3 { margin: 0 0 5px; color: #1a1a2e; font-size: 1.1rem; }
    .desc { color: #888; font-size: 0.85rem; margin: 5px 0; }
    .price { font-size: 1.3rem; font-weight: 700; color: #e94560; margin: 8px 0; }
    .stock { font-size: 0.85rem; color: #27ae60; }
    .stock.low { color: #e74c3c; }
    .card-actions { display: flex; gap: 8px; margin-top: 12px; justify-content: center; }
    .btn { padding: 8px 16px; border: none; border-radius: 5px; cursor: pointer; text-decoration: none; color: white; font-size: 0.85rem; }
    .btn-cart { background: #e94560; }
    .btn-view { background: #3498db; }
    .btn:disabled { background: #ddd; cursor: not-allowed; }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  searchTerm = '';
  categoryFilter = '';

  constructor(private productService: ProductService, private cartState: CartStateService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => this.products = data);
    this.categories = this.productService.getCategories();
  }

  get filteredProducts(): Product[] {
    return this.products.filter(p => {
      const matchSearch = !this.searchTerm || p.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchCategory = !this.categoryFilter || p.category === this.categoryFilter;
      return matchSearch && matchCategory;
    });
  }

  addToCart(product: Product): void {
    this.cartState.addToCart(product);
    alert(`${product.name} added to cart!`);
  }
}
