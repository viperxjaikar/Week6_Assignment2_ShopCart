import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product } from '../models/app.models';

/**
 * Product Service — handles API integration.
 * Falls back to mock data if backend is unavailable.
 *
 * @author Gonuguntala Jaikar Ramu
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/api/products';

private mockProducts: Product[] = [
  { id: 1, name: 'iPhone 15', description: 'Apple smartphone with A16 chip', price: 79999, category: 'Electronics', stock: 10 },
  { id: 2, name: 'Samsung Galaxy S24', description: 'Samsung flagship phone', price: 69999, category: 'Electronics', stock: 15 },
  { id: 3, name: 'Sony WH-1000XM5', description: 'Noise cancelling headphones', price: 24999, category: 'Electronics', stock: 20 },
  { id: 4, name: 'MacBook Air M3', description: 'Apple laptop with M3 chip', price: 114900, category: 'Laptops', stock: 8 },
  { id: 5, name: 'Nike Air Max', description: 'Running shoes', price: 8999, category: 'Footwear', stock: 50 },
  { id: 6, name: 'Adidas Ultraboost', description: 'Premium running shoes', price: 12999, category: 'Footwear', stock: 30 },
  { id: 7, name: 'The Alchemist', description: 'Novel by Paulo Coelho', price: 399, category: 'Books', stock: 100 },
  { id: 8, name: 'Clean Code', description: 'Programming book', price: 2499, category: 'Books', stock: 40 },
  { id: 9, name: 'Yoga Mat', description: 'Premium exercise mat', price: 1299, category: 'Fitness', stock: 60 },
  { id: 10, name: 'Protein Powder', description: 'Whey protein 1kg', price: 1999, category: 'Fitness', stock: 45 },
  { id: 11, name: 'Dell Monitor 27"', description: '4K IPS display', price: 22999, category: 'Electronics', stock: 12 },
  { id: 12, name: 'Mechanical Keyboard', description: 'RGB gaming keyboard', price: 4999, category: 'Electronics', stock: 25 }
];

  constructor(private http: HttpClient) {}

  /** Fetch products from API, fallback to mock data. */
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      catchError(() => {
        console.log('API unavailable — using mock data');
        return of(this.mockProducts);
      })
    );
  }

  /** Get product by ID from API, fallback to mock. */
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => {
        const product = this.mockProducts.find(p => p.id === id);
        return of(product as Product);
      })
    );
  }

  /** Get unique categories. */
  getCategories(): string[] {
    return [...new Set(this.mockProducts.map(p => p.category))];
  }
}
