import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Products } from './products/products';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: 'dashboard', component: Dashboard, canActivate: [authGuard]},
    {path: 'products', component: Products,canActivate:[authGuard]},
    {path: 'products/:id', loadComponent: () => import('./product-details/product-details').then(m => m.ProductDetails),canActivate:[authGuard]},
    {path: '', redirectTo: '/login', pathMatch: 'full'}
];
