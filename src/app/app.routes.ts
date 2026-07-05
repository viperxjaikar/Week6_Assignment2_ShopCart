import { Routes } from '@angular/router';

/**
 * App routes with LAZY LOADING.
 * Each module is loaded only when the route is visited.
 * loadChildren uses dynamic import() for code splitting.
 *
 * @author Gonuguntala Jaikar Ramu
 */
export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },

  // Lazy-loaded Products module
  { path: 'products', loadChildren: () => import('./modules/products/products.routes').then(m => m.PRODUCT_ROUTES) },

  // Lazy-loaded Cart module
  { path: 'cart', loadChildren: () => import('./modules/cart/cart.routes').then(m => m.CART_ROUTES) },

  // Lazy-loaded Orders module
  { path: 'orders', loadChildren: () => import('./modules/orders/orders.routes').then(m => m.ORDER_ROUTES) },

  // 404
  { path: '**', redirectTo: 'products' }
];
