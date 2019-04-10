import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from '../home.component';
import { FragranceSectionComponent } from '../../fragrance/fragrance-section/fragrance-section.component';
import { FragranceCardComponent } from '../../fragrance/fragrance-card/fragrance-card.component';

@NgModule({
  declarations: [
    HomeComponent,
    FragranceSectionComponent,
    FragranceCardComponent
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    HomeComponent,
    FragranceSectionComponent,
    FragranceCardComponent
  ]
})
export class HomeModule { }
