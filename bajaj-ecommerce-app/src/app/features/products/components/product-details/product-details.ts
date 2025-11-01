import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductsApi } from '../../services/products-api';
import { CartService } from '../../../carts/services/cart.service';
import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'bajaj-product-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private _productsApi = inject(ProductsApi);
  private _cart = inject(CartService);
  private _toast = inject(ToastService);

  product: any = null;
  productId: string = '';

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id')!;
    this._productsApi.getProductById(this.productId).subscribe({
      next: (res) => (this.product = res.data),
      error: (err) => console.error(err),
    });
  }

  protected addToCart(): void {
    const p = this.product as any;
    if (!p) return;
    const originalPrice = p.price || 0;
    const discountPercent = p.discount || 0;
    const finalPrice = originalPrice - (originalPrice * discountPercent) / 100;
    this._cart.add({
      productId: p._id || p.id,
      name: p.name || p.title,
      originalPrice,
      discountPercent,
      finalPrice,
      quantity: 1,
      imageUrl: (p.images && p.images[0]) || undefined,
    });
    this._toast.show('Item added to cart', 'success');
  }
}
