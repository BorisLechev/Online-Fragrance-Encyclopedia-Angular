import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FragranceDetailsComponent } from './fragrance-details/fragrance-details.component';
import { FragranceCommentComponent } from './fragrance-comment/fragrance-comment.component';
import { UserFragranceRoutingModule } from './user-routing.module';

@NgModule({
  declarations: [
    FragranceDetailsComponent,
    FragranceCommentComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UserFragranceRoutingModule
  ]
})
export class UserFragranceModule { }