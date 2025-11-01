import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Product, ProductData } from '../models/product';
import { ProductDetailsResponse } from '../models/product-details-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsApi {
  private _baseUrl: string = 'http://localhost:9090/api';

  private _httpClient = inject(HttpClient);

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || localStorage.getItem('jwtToken') || localStorage.getItem('authToken') || '';
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      headers['x-auth-token'] = token;
      headers['auth-token'] = token;
      headers['x-access-token'] = token;
    }
    return new HttpHeaders(headers);
  }

  public getAllProducts(): Observable<{ data: ProductData[] }> {
    return this._httpClient.get<{ data: ProductData[] }>(`${this._baseUrl}/products`);
  }

  public getProducts(
    page: number,
    limit: number
  ): Observable<{ data: ProductData[]; total: number }> {
    return this._httpClient.get<{ data: ProductData[]; total: number }>(
      `${this._baseUrl}/products?page=${page}&limit=${limit}`
    );
  }

  public getProductById(id: string): Observable<ProductDetailsResponse> {
    return this._httpClient.get<ProductDetailsResponse>(`${this._baseUrl}/products/${id}`);
  }

  public getProductDetails(id: string): Observable<ProductDetailsResponse> {
    return this.getProductById(id);
  }

  public getProductsByCategory(
    category: string
  ): Observable<{ data: ProductData[]; total: number }> {
    return this._httpClient.get<{ data: ProductData[]; total: number }>(
      `${this._baseUrl}/products?category=${category}`
    );
  }

  public searchProducts(keyword: string): Observable<{ data: ProductData[]; total: number }> {
    return this._httpClient.get<{ data: ProductData[]; total: number }>(
      `${this._baseUrl}/products?keyword=${keyword}`
    );
  }

  public getProtectedExample(): Observable<any> {
    return this._httpClient.get(`${this._baseUrl}/products/protected`, { headers: this.authHeaders() });
  }
}
