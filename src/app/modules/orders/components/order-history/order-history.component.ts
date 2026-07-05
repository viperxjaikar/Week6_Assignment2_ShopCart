import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartStateService } from '../../../../state/cart-state.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="orders-page">
      <h2>📦 Order History</h2>
      <div *ngIf="(cartState.orders$ | async)?.length === 0" class="empty">
        <p>No orders yet.</p>
        <a routerLink="/products" class="btn">Start Shopping</a>
      </div>
      <div *ngFor="let order of cartState.orders$ | async" class="order-card">
        <div class="order-header">
          <span><strong>Order #{{ order.id }}</strong></span>
          <span>{{ order.date }}</span>
          <span class="status">{{ order.status }}</span>
        </div>
        <div *ngFor="let item of order.items" class="order-item">
          {{ item.product.name }} × {{ item.quantity }} — ₹{{ item.product.price * item.quantity | number }}
        </div>
        <div class="order-total">Total: ₹{{ order.total | number }}</div>
      </div>
    </div>
  `,
  styles: [`
    .orders-page { padding: 20px; }
    .empty { text-align: center; padding: 60px; color: #999; }
    .btn { padding: 10px 25px; background: #e94560; color: white; text-decoration: none; border-radius: 5px; }
    .order-card { background: white; border-radius: 10px; padding: 20px; margin: 15px 0; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .order-header { display: flex; justify-content: space-between; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #eee; }
    .status { background: #27ae60; color: white; padding: 3px 10px; border-radius: 12px; font-size: 0.8rem; }
    .order-item { padding: 5px 0; color: #555; }
    .order-total { margin-top: 10px; font-size: 1.2rem; font-weight: 700; color: #e94560; text-align: right; }
  `]
})
export class OrderHistoryComponent {
  constructor(public cartState: CartStateService) {}
}
