import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartStateService } from '../../../../state/cart-state.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-cart-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cart-page">
      <h2>🛒 Shopping Cart</h2>

      <div *ngIf="(cartState.cart$ | async)?.length === 0" class="empty">
        <p>Your cart is empty.</p>
        <a routerLink="/products" class="btn">Browse Products</a>
      </div>

      <div *ngIf="(cartState.cart$ | async) as items">
        <div *ngIf="items.length > 0">
          <table class="table">
            <thead>
              <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let item of items">
                <td> {{ item.product.name }}</td>
                <td>₹{{ item.product.price | number }}</td>
                <td>
                  <button (click)="updateQty(item.product.id, item.quantity - 1)" class="qty-btn">−</button>
                  <span class="qty">{{ item.quantity }}</span>
                  <button (click)="updateQty(item.product.id, item.quantity + 1)" class="qty-btn">+</button>
                </td>
                <td class="subtotal">₹{{ item.product.price * item.quantity | number }}</td>
                <td><button (click)="remove(item.product.id)" class="btn-remove">Remove</button></td>
              </tr>
            </tbody>
          </table>

          <div class="cart-summary">
            <div class="total">Total: <strong>₹{{ cartState.cartTotal$ | async | number }}</strong></div>
            <div class="summary-actions">
              <button (click)="placeOrder()" class="btn btn-order">Place Order</button>
              <button (click)="cartState.clearCart()" class="btn btn-clear">Clear Cart</button>
              <a routerLink="/products" class="btn btn-continue">Continue Shopping</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-page { padding: 20px; }
    .empty { text-align: center; padding: 60px; color: #999; }
    .table { width: 100%; border-collapse: collapse; margin: 15px 0; }
    .table th, .table td { padding: 15px; text-align: left; border-bottom: 1px solid #eee; }
    .table th { background: #1a1a2e; color: white; }
    .qty-btn { width: 30px; height: 30px; border: 1px solid #ddd; background: white; cursor: pointer; font-size: 1.1rem; border-radius: 4px; }
    .qty { display: inline-block; width: 40px; text-align: center; font-weight: 600; }
    .subtotal { font-weight: 600; color: #e94560; }
    .btn-remove { padding: 5px 12px; background: #e74c3c; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .cart-summary { background: white; padding: 25px; border-radius: 10px; margin-top: 20px; display: flex; justify-content: space-between; align-items: center; }
    .total { font-size: 1.5rem; color: #1a1a2e; }
    .summary-actions { display: flex; gap: 10px; }
    .btn { padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; color: white; text-decoration: none; font-size: 0.9rem; }
    .btn-order { background: #27ae60; }
    .btn-clear { background: #e74c3c; }
    .btn-continue { background: #3498db; }
  `]
})
export class CartViewComponent {
  constructor(public cartState: CartStateService, private router: Router) {}

  updateQty(id: number, qty: number): void {
    this.cartState.updateQuantity(id, qty);
  }

  remove(id: number): void {
    this.cartState.removeFromCart(id);
  }

  placeOrder(): void {
    const order = this.cartState.placeOrder();
    if (order) {
      alert(`Order #${order.id} placed successfully! Total: ₹${order.total}`);
      this.router.navigate(['/orders']);
    }
  }
}
