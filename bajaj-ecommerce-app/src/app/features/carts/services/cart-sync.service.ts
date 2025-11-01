import { Injectable, inject } from '@angular/core';
import { CartService } from './cart.service';
import { CartApi } from './cart-api';
import { forkJoin, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartSyncService {
  private _cart = inject(CartService);
  private _api = inject(CartApi);

  syncLocalToServer(): void {
    const token = localStorage.getItem('token') || localStorage.getItem('jwtToken') || localStorage.getItem('authToken');
    if (!token) return; // only when logged in
    const items = this._cart.items;
    if (!items.length) return;
    const calls = items.map(i => this._api.addV2({ productId: i.productId, quantity: i.quantity }));
    (calls.length ? forkJoin(calls) : of([])).subscribe({
      next: () => {
        this._api.getV2().subscribe({
          next: (res) => {
            try {
              const serverItems = Array.isArray(res?.items || res?.data) ? (res.items || res.data) : [];
              if (serverItems.length > 0) {
                (this._cart as any)._items = serverItems.map((s: any) => ({
                  productId: s.productId || s._id || s.id,
                  name: s.name || s.title,
                  originalPrice: s.originalPrice || s.price || 0,
                  discountPercent: s.discountPercent || s.discount || 0,
                  finalPrice: s.finalPrice || s.price || 0,
                  quantity: s.quantity || 1,
                  imageUrl: s.imageUrl || (s.images && s.images[0]) || undefined,
                }));
                (this._cart as any).save?.();
              }
            } catch {}
          },
          error: () => {}
        });
      },
      error: () => {}
    });
  }
}
