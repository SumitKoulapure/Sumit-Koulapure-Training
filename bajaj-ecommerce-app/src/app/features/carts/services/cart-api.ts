import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartApi {
  private _baseUrl = 'http://localhost:9090/api';
  private _http = inject(HttpClient);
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

  // Legacy endpoints
  add(payload: any): Observable<any> { return this._http.post(`${this._baseUrl}/carts/items`, payload, { headers: this.authHeaders() }); }
  get(): Observable<any> { return this._http.get(`${this._baseUrl}/carts`, { headers: this.authHeaders() }); }
  remove(id: string): Observable<any> { return this._http.delete(`${this._baseUrl}/carts/items/${id}`, { headers: this.authHeaders() }); }

  // New endpoints per spec
  addV2(payload: { productId: string; quantity: number }): Observable<any> {
    return this._http.post(`${this._baseUrl.replace('/api','')}/api/cart/add`, payload, { headers: this.authHeaders() });
  }
  getV2(): Observable<any> {
    return this._http.get(`${this._baseUrl.replace('/api','')}/api/cart`, { headers: this.authHeaders() });
  }
  removeV2(id: string): Observable<any> {
    return this._http.delete(`${this._baseUrl.replace('/api','')}/api/cart/${id}`, { headers: this.authHeaders() });
  }
}
