import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './product/product';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ProductModel } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Product, FormsModule],
  templateUrl: './products.html'
})
export class Products implements OnInit {
  auth = inject(AuthService);
  http = inject(HttpClient);
  router = inject(Router);
  route = inject(ActivatedRoute);

  products = signal<ProductModel[]>([]);
  loading = signal<boolean>(true);
  error = signal('');
  searchQuery = signal('');

  ngOnInit() {
    // Subscribe to query params to fetch products automatically
    this.route.queryParams.subscribe(params => {
      const q = params['q'] || '';
      this.searchQuery.set(q);
      this.fetchProducts();
    });
  }

  fetchProducts() {
    this.loading.set(true);
    const query = this.searchQuery().trim();
    let url = 'https://dummyjson.com/products?limit=12&skip=0&select=title,description,price,category,discountPercentage,rating,thumbnail';
    
    if (query) {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=12&skip=0&select=title,description,price,category,discountPercentage,rating,thumbnail`;
    }

    this.http.get<{ products: ProductModel[] }>(url).subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load products');
        this.loading.set(false);
      }
    });
  }

  search() {
    // Navigate and update the URL. The subscription in ngOnInit will trigger fetchProducts.
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.searchQuery().trim() || null },
      queryParamsHandling: 'merge'
    });
  }
}
