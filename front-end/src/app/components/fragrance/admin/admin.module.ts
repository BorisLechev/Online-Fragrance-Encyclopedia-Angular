import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateFragranceComponent } from './create-fragrance/create-fragrance.component';
import { EditFragranceComponent } from './edit-fragrance/edit-fragrance.component';
import { AdminFragranceRoutingModule } from './admin-routing.module';

@NgModule({
  declarations: [
    CreateFragranceComponent,
    EditFragranceComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AdminFragranceRoutingModule
  ]
})
export class AdminFragranceModule { }