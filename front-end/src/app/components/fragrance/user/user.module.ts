import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FragranceDetailsComponent } from './fragrance-details/fragrance-details.component';
import { ReviewCreateComponent } from './review-create/review-create.component';
import { ReviewListComponent } from './review-list/review-list.component';
import { UserFragranceRoutingModule } from './user-routing.module';
import { ShoppingCartComponent } from './shopping-cart/shopping-cart.component';
import { UserOrdersComponent } from './user-orders/user-orders.component';

@NgModule({
  declarations: [
    FragranceDetailsComponent,
    ReviewCreateComponent,
    ReviewListComponent,
    ShoppingCartComponent,
    UserOrdersComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UserFragranceRoutingModule
  ]
})
export class UserFragranceModule { }