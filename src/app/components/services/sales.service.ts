import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatsService {

  private baseUrl = 'http://localhost:5001/api/stats';

  constructor(private http: HttpClient) { }

  getProductsByCategory(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/products-by-category`);
  }

  getAvailability(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/availability`);
  }

  getSalesMonthly(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/sales-monthly`);
  }
}
