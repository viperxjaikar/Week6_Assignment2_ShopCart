import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartStateService } from '../../../../state/cart-state.service';

/** Reusable cart icon with item count badge. @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-cart-icon',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a routerLink="/cart" class="cart-icon">
      🛒
      <span *ngIf="(cartState.cartCount$ | async) as count" class="badge">{{ count }}</span>
    </a>
  `,
  styles: [`
    .cart-icon { position: relative; text-decoration: none; font-size: 1.4rem; padding: 5px 10px; }
    .badge { position: absolute; top: -5px; right: -5px; background: #e94560; color: white; font-size: 0.7rem; padding: 2px 6px; border-radius: 50%; font-weight: 700; }
  `]
})
export class CartIconComponent {
  constructor(public cartState: CartStateService) {}
}
