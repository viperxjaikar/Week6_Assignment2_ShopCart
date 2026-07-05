import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, Product, Order } from '../models/app.models';

/**
 * Cart State Service — centralized state management for the shopping cart.
 *
 * Uses BehaviorSubject to provide reactive state updates.
 * All components subscribe to state changes — UI auto-updates.
 *
 * State managed:
 * - Cart items (add, remove, update quantity, clear)
 * - Orders (place order, order history)
 * - Derived state (total price, item count)
 *
 * @author Gonuguntala Jaikar Ramu
 */
@Injectable({
  providedIn: 'root'
})
export class CartStateService {

  // ======================== State ========================
  private cartItems: CartItem[] = [];
  private orders: Order[] = [];
  private nextOrderId = 1;

  // ======================== Subjects ========================
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private ordersSubject = new BehaviorSubject<Order[]>([]);

  // ======================== Observables ========================
  cart$ = this.cartSubject.asObservable();
  orders$ = this.ordersSubject.asObservable();

  /** Total number of items in cart. */
  cartCount$: Observable<number> = this.cart$.pipe(
    map(items => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  /** Total price of cart. */
  cartTotal$: Observable<number> = this.cart$.pipe(
    map(items => items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0))
  );

  // ======================== Cart Actions ========================

  /** Add product to cart. If already exists, increment quantity. */
  addToCart(product: Product): void {
    const existing = this.cartItems.find(item => item.product.id === product.id);

    if (existing) {
      if (existing.quantity < product.stock) {
        existing.quantity++;
      }
    } else {
      this.cartItems.push({ product, quantity: 1 });
    }

    this.cartSubject.next([...this.cartItems]);
  }

  /** Remove item from cart. */
  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.cartSubject.next([...this.cartItems]);
  }

  /** Update quantity of an item. */
  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else if (quantity <= item.product.stock) {
        item.quantity = quantity;
        this.cartSubject.next([...this.cartItems]);
      }
    }
  }

  /** Clear entire cart. */
  clearCart(): void {
    this.cartItems = [];
    this.cartSubject.next([]);
  }

  /** Get current cart items (snapshot). */
  getCartItems(): CartItem[] {
    return [...this.cartItems];
  }

  // ======================== Order Actions ========================

  /** Place order from current cart. */
  placeOrder(): Order | null {
    if (this.cartItems.length === 0) return null;

    const total = this.cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    const order: Order = {
      id: this.nextOrderId++,
      items: [...this.cartItems],
      total,
      date: new Date().toISOString().split('T')[0],
      status: 'PLACED'
    };

    this.orders.push(order);
    this.ordersSubject.next([...this.orders]);
    this.clearCart();

    return order;
  }

  /** Get order history. */
  getOrders(): Order[] {
    return [...this.orders];
  }
}
