import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateFragranceComponent } from './create-fragrance/create-fragrance.component';
import { EditFragranceComponent } from './edit-fragrance/edit-fragrance.component';
import { FragranceRoutingModule } from './fragrance-routing.module';
import { FragranceDetailsComponent } from './fragrance-details/fragrance-details.component';
import { FragranceCommentComponent } from './fragrance-comment/fragrance-comment.component';

@NgModule({
  declarations: [
    CreateFragranceComponent,
    EditFragranceComponent,
    FragranceDetailsComponent,
    FragranceCommentComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FragranceRoutingModule,
  ]
})
export class FragranceModule { }