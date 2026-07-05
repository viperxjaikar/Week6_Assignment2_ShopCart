# 🛒 ShopCart — Angular State Management & Lazy Loading

## Week 6 — Assignment 2: Shopping Cart with State Management, API Integration & Lazy Loading

An **Angular shopping cart application** with centralized state management using BehaviorSubject, REST API integration via HttpClient, and performance optimization through lazy-loaded modules.

---

## 📌 About

This SPA features a product catalog, shopping cart with quantity management, and order history. The cart state is managed centrally — all components auto-update when items are added/removed. Modules are lazy-loaded for optimized bundle size and faster initial load.

---

## 🚀 Features

| Feature | Description |
|---|---|
| Product Catalog | Grid view with search and category filter |
| Product Detail | Individual product page with add-to-cart |
| Shopping Cart | Add, remove, update quantity, clear cart |
| Cart Badge | Real-time item count in navbar (reactive) |
| Place Order | Converts cart to order, clears cart |
| Order History | View past orders with items and totals |
| Lazy Loading | Products, Cart, Orders modules loaded on demand |

---

## 🧠 Concepts Demonstrated

### 1. Shopping Cart Module
- Add to cart, remove, update quantity, clear
- Cart summary with subtotals and grand total
- Place order → moves cart items to order history

### 2. State Management (BehaviorSubject)
- `CartStateService` — centralized singleton managing all state
- `BehaviorSubject<CartItem[]>` for cart, `BehaviorSubject<Order[]>` for orders
- Derived observables: `cartCount$` and `cartTotal$` using `pipe(map())`
- Navbar's `CartIconComponent` subscribes via `async` pipe — badge auto-updates
- All components share same state — no prop drilling

### 3. API Integration (HttpClient)
- `ProductService.getProducts()` calls `GET /api/products`
- `ProductService.getProductById()` calls `GET /api/products/:id`
- Fallback to mock data if backend is unavailable (`catchError`)
- `provideHttpClient()` registered in app config

### 4. Lazy Loading (Performance Optimization)
```typescript
// app.routes.ts — modules loaded ONLY when route is visited
{ path: 'products', loadChildren: () => import('./modules/products/products.routes').then(m => m.PRODUCT_ROUTES) },
{ path: 'cart', loadChildren: () => import('./modules/cart/cart.routes').then(m => m.CART_ROUTES) },
{ path: 'orders', loadChildren: () => import('./modules/orders/orders.routes').then(m => m.ORDER_ROUTES) }
```
- Each module has its own `*.routes.ts` file
- Code splitting — smaller initial bundle
- Modules downloaded on first navigation to that route

---

## 📁 Project Structure

```
Week6_Assignment2/
├── angular.json, package.json, tsconfig.json
├── README.md
└── src/
    └── app/
        ├── app.component.ts
        ├── app.config.ts
        ├── app.routes.ts                              # Lazy-loaded routes
        ├── models/
        │   └── app.models.ts                          # Product, CartItem, Order
        ├── services/
        │   └── product.service.ts                     # API integration
        ├── state/
        │   └── cart-state.service.ts                  # Centralized state
        ├── components/
        │   └── navbar/navbar.component.ts
        └── modules/
            ├── products/                              # Lazy-loaded module
            │   ├── products.routes.ts
            │   └── components/
            │       ├── product-list/
            │       └── product-detail/
            ├── cart/                                   # Lazy-loaded module
            │   ├── cart.routes.ts
            │   └── components/
            │       ├── cart-view/
            │       └── cart-icon/                      # Reusable component
            └── orders/                                # Lazy-loaded module
                ├── orders.routes.ts
                └── components/
                    └── order-history/
```

---

## ⚙️ Setup & Run

```bash
cd Week6_Assignment2
npm install
ng serve
# Open http://localhost:4200
```

Optionally run Spring Boot backend on port 8080 for live API. Without it, mock data is used automatically.

---

## 🔄 State Flow

```
User clicks "Add to Cart"
  → CartStateService.addToCart(product)
    → BehaviorSubject emits new cart array
      → CartIconComponent badge updates (async pipe)
      → CartViewComponent table updates (async pipe)
      → cartCount$ and cartTotal$ recalculate (derived state)

User clicks "Place Order"
  → CartStateService.placeOrder()
    → Creates Order from cart items
    → Clears cart → cart$ emits []
    → orders$ emits new order
      → OrderHistoryComponent shows new order
```

---

## 🛠️ Technologies Used

- **Framework:** Angular 17
- **State:** BehaviorSubject (RxJS), derived observables
- **HTTP:** HttpClient with catchError fallback
- **Lazy Loading:** loadChildren + dynamic import()
- **Language:** TypeScript

---

## 👤 Author

**Gonuguntala Jaikar Ramu**

---
