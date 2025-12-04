// src/app/pages/product-detail-page.component/product-detail-page.component.ts
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service/product.service';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.css',
})
export class ProductDetailPageComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  readonly productsSvc = inject(ProductService);

  readonly id = Number(this.route.snapshot.paramMap.get('id'));
  readonly product = computed(() => this.productsSvc.products().find(p => p.id === this.id));

  remove() {
    this.productsSvc.removeById(this.id);
    this.router.navigate(['/products']);
  }
}
