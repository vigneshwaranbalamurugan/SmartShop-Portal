import { Component, input, inject,computed, Injectable } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product.html'
})

export class Product {
  auth=inject(AuthService);
  router=inject(Router);
  product = input.required<any>();

  discountedPrice = computed(() => {
    const p = this.product();
    if (p.discountPercentage) {
      return (p.price - (p.price * p.discountPercentage / 100)).toFixed(2);
    }
    return p.price?.toFixed(2);
  });
}
