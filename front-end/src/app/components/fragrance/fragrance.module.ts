import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateFragranceComponent } from './create-fragrance/create-fragrance.component';
import { EditFragranceComponent } from './edit-fragrance/edit-fragrance.component';
import { FragranceRoutingModule } from './fragrance-routing.module';

@NgModule({
  declarations: [
    CreateFragranceComponent,
    EditFragranceComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FragranceRoutingModule,
  ]
})
export class FragranceModule { }