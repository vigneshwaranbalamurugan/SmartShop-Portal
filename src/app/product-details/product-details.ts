import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Location, DatePipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './product-details.html'
})

export class ProductDetails implements OnInit {
  route = inject(ActivatedRoute);
  http = inject(HttpClient);
  location = inject(Location);

  product = signal<any>(null);
  loading = signal(true);
  error = signal('');
  
  discountedPrice = computed(() => {
    const p = this.product();
    if (p && p.discountPercentage) {
      return (p.price - (p.price * p.discountPercentage / 100)).toFixed(2);
    }
    return p?.price?.toFixed(2);
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.http.get<any>(`https://dummyjson.com/products/${id}`).subscribe({
        next: (data) => {
          this.product.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Failed to load product details');
          this.loading.set(false);
        }
      });
    }
  }
  
  goBack() {
    this.location.back();
  }
}
