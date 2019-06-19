import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { FragranceDetailsComponent } from './fragrance-details/fragrance-details.component';
import { ShoppingCartComponent } from './shopping-cart/shopping-cart.component';
// import { UserOrdersComponent } from './user-orders/user-orders.component';

const fragranceRoutes: Route[] = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'fragrance/details/:id', component: FragranceDetailsComponent },
  { path: 'cart', component: ShoppingCartComponent },
  // { path: 'orders', component: UserOrdersComponent },
  { path: '**', redirectTo: '/home' }
];

@NgModule({
  imports: [
    RouterModule.forChild(fragranceRoutes),
  ],
  exports: [
    RouterModule
  ]
})
export class UserFragranceRoutingModule { }