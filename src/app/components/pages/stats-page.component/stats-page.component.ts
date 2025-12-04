import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { HttpClient, HttpClientModule } from '@angular/common/http';  // Import de HttpClientModule et HttpClient
import { Color, ScaleType, LegendPosition } from '@swimlane/ngx-charts';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-stats-page',
  standalone: true,
  imports: [CommonModule, NgxChartsModule, HttpClientModule],  // Import de HttpClientModule ici
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stats-page.component.html',
  styleUrls: ['./stats-page.component.css']
})
export class StatsPageComponent {
  private api = inject(HttpClient);  // Utilisation de HttpClient ici

  view: [number, number] = [800, 360];

  scheme: Color = {
    name: 'custom',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
  };

  legend = true;
  legendPosition = LegendPosition.Below;

  byCategory = signal<{ name: string; value: number }[]>([]);  // Type explicite pour `byCategory`
  availability = signal<{ name: string; value: number }[]>([]);  // Type explicite pour `availability`
  salesMonthly = signal<{ name: string; series: { name: string; value: number }[] }[]>([]);  // Type explicite pour `salesMonthly`

  totalSales: number = 0;
  meanPrice: number = 0;
  mostSoldProduct: string = '';

  constructor() {
    this.load();
  }

  async load() {
    const categoryData = await firstValueFrom(this.api.get('/api/stats/products-by-category'));
    if (Array.isArray(categoryData)) {
      this.byCategory.set(categoryData as { name: string; value: number }[]);  // Type explicite ici
    }

    const availabilityData = await firstValueFrom(this.api.get('/api/stats/availability'));
    if (Array.isArray(availabilityData)) {
      this.availability.set(availabilityData as { name: string; value: number }[]);  // Type explicite ici
    }

    const salesData = await firstValueFrom(this.api.get('/api/stats/sales-monthly'));
    if (Array.isArray(salesData)) {
      this.salesMonthly.set(salesData as { name: string; series: { name: string; value: number }[] }[]);  // Type explicite ici
    }

    this.calculateMetrics();
  }

  calculateMetrics() {
    this.totalSales = this.salesMonthly().reduce((sum, record) => {
      return sum + (record.series.reduce((total, item) => total + item.value, 0));
    }, 0);

    const totalItems = this.salesMonthly().reduce((sum, record) => sum + record.series.length, 0);
    this.meanPrice = this.totalSales / totalItems;

    const productSales = this.salesMonthly().reduce((acc, record) => {
      record.series.forEach(item => {
        acc[item.name] = (acc[item.name] || 0) + item.value;
      });
      return acc;
    }, {} as { [productName: string]: number });

    this.mostSoldProduct = Object.keys(productSales).reduce((a, b) => productSales[a] > productSales[b] ? a : b);
  }

  getCategoryData(data: any[]) {
    const categoryData: { name: string; value: number }[] = [];
    data.forEach(record => {
      const category = this.getCategory(record.product_id);
      const existing = categoryData.find(item => item.name === category);
      if (existing) {
        existing.value += record.quantity;
      } else {
        categoryData.push({ name: category, value: record.quantity });
      }
    });
    return categoryData;
  }

  getAvailabilityData(data: any[]) {
    const available = data.filter(record => record.quantity > 0).length;
    const unavailable = data.length - available;
    return [
      { name: 'Disponible', value: available },
      { name: 'Indisponible', value: unavailable }
    ];
  }

  getCategory(productId: number) {
    switch (productId) {
      case 1: return 'Breads';
      case 2: return 'Pastries';
      case 3: return 'Cakes';
      case 4: return 'Sweets';
      case 5: return 'Drinks';
      default: return 'Others';
    }
  }
}
