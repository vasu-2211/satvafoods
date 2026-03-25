import { Routes } from '@angular/router';
import { Products } from './products/products';
import { Cart } from './cart/cart';
import { Orders } from './orders/orders';
import { Login } from './login/login';
import { Register } from './register/register';

// ADMIN
import { LayoutComponent } from './admin/layout/layout';
import { DashboardComponent } from './admin/dashboard/dashboard';
import { ProductsComponent } from './admin/products/products';

export const routes: Routes = [

  // ✅ DEFAULT
  { path: '', redirectTo: 'products', pathMatch: 'full' },

  // USER
  { path: 'products', component: Products },
  { path: 'cart', component: Cart },
  { path: 'orders', component: Orders },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then(m => m.Profile)
  },

  // ADMIN
  {
    path: 'admin',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'products', component: ProductsComponent },
      {
        path: 'users',
        loadComponent: () =>
          import('./admin/users/users').then(m => m.UsersComponent)
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./admin/orders/orders').then(m => m.OrdersComponent)
      }
    ]
  }
];