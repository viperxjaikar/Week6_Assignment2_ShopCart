import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../../models/app.models';
import { ProductService } from '../../../../services/product.service';
import { CartStateService } from '../../../../state/cart-state.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="detail" *ngIf="product">
      <div class="detail-card">
        <div class="info">
          <h2>{{ product.name }}</h2>
          <p class="category">{{ product.category }}</p>
          <p class="desc">{{ product.description }}</p>
          <p class="price">₹{{ product.price | number }}</p>
          <p class="stock">In Stock: {{ product.stock }}</p>
          <button (click)="addToCart()" class="btn" [disabled]="product.stock === 0">Add to Cart</button>
          <a routerLink="/products" class="btn btn-back">Back to Products</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .detail { padding: 20px; }
    .detail-card { display: flex; gap: 40px; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); max-width: 700px; }
    .image { font-size: 6rem; display: flex; align-items: center; }
    .info h2 { margin: 0 0 5px; color: #1a1a2e; }
    .category { color: #888; font-size: 0.9rem; }
    .desc { margin: 10px 0; color: #555; }
    .price { font-size: 1.8rem; font-weight: 700; color: #e94560; margin: 10px 0; }
    .stock { color: #27ae60; margin-bottom: 15px; }
    .btn { padding: 10px 25px; border: none; border-radius: 5px; cursor: pointer; color: white; background: #e94560; margin-right: 10px; text-decoration: none; font-size: 0.95rem; }
    .btn-back { background: #95a5a6; }
    .btn:disabled { background: #ddd; }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;

  constructor(private route: ActivatedRoute, private productService: ProductService, private cartState: CartStateService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe(p => this.product = p);
  }

  addToCart(): void {
    if (this.product) {
      this.cartState.addToCart(this.product);
      alert(`${this.product.name} added to cart!`);
    }
  }
}
