import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register';
import { LoginComponent } from './components/login/login';
import { ProductsComponent } from './components/products/products';
import { SearchProductsComponent } from './components/search-products/searchProducts';
import { ProfileComponent } from './components/profile/profile';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent, canActivate: [guestGuard] },
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  { path: 'products', component: ProductsComponent },
  { path: 'search-products', component: SearchProductsComponent },
  { path: 'profile', component: ProfileComponent },
];
