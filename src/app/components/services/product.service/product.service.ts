// src/app/services/product.service/product.service.ts
import { Injectable, signal } from '@angular/core';
import { Product } from '../../models/product.model/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly products = signal<Product[]>([
    { id: 1, name: 'Baguette tradition', category: 'bread', imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=1200&auto=format', description: 'Farine de blé, croûte croustillante, mie alvéolée.', price: 1.3, isAvailable: true },
    { id: 2, name: 'Pain au chocolat', category: 'viennoiserie', imageUrl: 'https://images.unsplash.com/photo-1568051243853-602a5a3a6f0d?q=80&w=1200&auto=format', description: 'Feuilletage pur beurre, barres de chocolat.', price: 1.1, isAvailable: true },
    { id: 3, name: 'Éclair au café', category: 'patisserie', imageUrl: 'https://images.unsplash.com/photo-1606491956689-2c94b0d5c2f0?q=80&w=1200&auto=format', description: 'Pâte à choux, crème café, fondant.', price: 2.9, isAvailable: false },
  ]);

  removeById(id: number) {
    this.products.update(list => list.filter(p => p.id !== id));
  }
}
