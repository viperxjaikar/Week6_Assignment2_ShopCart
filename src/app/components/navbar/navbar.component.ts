import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartIconComponent } from '../../modules/cart/components/cart-icon/cart-icon.component';
@Component({ selector: 'app-navbar', standalone: true, imports: [RouterLink, RouterLinkActive, CartIconComponent],
  template: `<nav class="navbar"><div class="brand"><h2>ShopCart</h2></div><ul class="nav-links"><li><a routerLink="/products" routerLinkActive="active">Products</a></li><li><a routerLink="/orders" routerLinkActive="active">Orders</a></li></ul><app-cart-icon></app-cart-icon></nav>`,
  styles: [`
.navbar{
  background:#1a1a2e;
  color:white;
  padding:15px 30px;
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.brand h2{
  margin:0;
  font-size:1.3rem;
  color:white;
  font-weight:700;
}

.nav-links{
  list-style:none;
  display:flex;
  gap:15px;
  margin:0;
  padding:0;
}

.nav-links a{
  color:#ddd;
  text-decoration:none;
  padding:8px 16px;
  border-radius:5px;
  transition:.3s;
}

.nav-links a:hover,
.nav-links a.active{
  background:#e94560;
  color:white;
}
`]
})
export class NavbarComponent {}
