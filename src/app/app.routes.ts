import { Routes } from '@angular/router';
import { Cart } from './cart/cart';
import { Merei } from './merei/merei';

export const routes: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  { path: 'cart', component: Cart },
  { path: 'merei', component: Merei },
];
