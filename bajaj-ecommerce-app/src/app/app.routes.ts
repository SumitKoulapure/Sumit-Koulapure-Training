import { Routes } from '@angular/router';

import { Home } from './shared/components/home/home';

import { productsRoutes } from './features/products/products.routes';
import { SecurityRoutes } from './features/security/security.routes';
import { CategoriesLists } from './features/categories/components/categories-lists/categories-lists';
import { CartPage } from './features/carts/components/cart-page/cart-page';
import { PaymentGateway } from './features/payments/components/payment-gateway/payment-gateway';
import { OrdersList } from './features/orders/components/orders-list/orders-list';
import { AdminPage } from './features/admin/admin-page/admin-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Home',
  },
  {
    path: 'home',
    component: Home,
    title: 'Home',
  },
  {
    path: 'category',
    component: CategoriesLists,
  },
  {
    path: 'auth',
    children: [...SecurityRoutes],
  },
  {
    path: 'products',
    children: productsRoutes,
  },
  {
    path: 'cart',
    component: CartPage,
    title: 'Cart',
  },
  {
    path: 'payment',
    component: PaymentGateway,
    title: 'Payment',
  },
  {
    path: 'orders',
    component: OrdersList,
    title: 'Orders',
  },
  {
    path: 'admin',
    component:AdminPage,
    title:'Admin'
  }
];
