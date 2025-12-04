// src/app/pages/product-page.component/product-page.component.ts
import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from '../../product-list/product-list';
import { ProductService } from '../../services/product.service/product.service';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [CommonModule, ProductList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.css',
})
export class ProductPageComponent {
  constructor(public productsSvc: ProductService) {}

  totalCount = computed(() => this.productsSvc.products().length);
  availableCount = computed(() => this.productsSvc.products().filter(p => p.isAvailable).length);

  onRemove(id: number) {
    this.productsSvc.removeById(id);
  }
}
