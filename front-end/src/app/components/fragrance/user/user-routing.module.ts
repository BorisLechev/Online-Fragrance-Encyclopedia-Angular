import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { FragranceDetailsComponent } from './fragrance-details/fragrance-details.component';

const fragranceRoutes: Route[] = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'fragrance/details/:id', component: FragranceDetailsComponent },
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