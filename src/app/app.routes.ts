// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { HomePagesComponent } from './components/pages/home-pages.component/home-pages.component';
import { ProductPageComponent } from './components/pages/product-page.component/product-page.component';
import { ProductDetailPageComponent } from './components/pages/product-detail-page.component/product-detail-page.component';
import { StatsPageComponent } from './components/pages/stats-page.component/stats-page.component';
export const routes: Routes = [
  { path: '', component: HomePagesComponent },
  { path: 'products', component: ProductPageComponent },
  { path: 'products/:id', component: ProductDetailPageComponent },
  { path: 'stats', component: StatsPageComponent },
];
