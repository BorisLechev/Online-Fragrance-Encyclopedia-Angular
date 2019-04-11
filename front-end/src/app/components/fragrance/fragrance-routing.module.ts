import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { CreateFragranceComponent } from './create-fragrance/create-fragrance.component';
import { EditFragranceComponent } from './edit-fragrance/edit-fragrance.component';

const fragranceRoutes: Route[] = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'create', component: CreateFragranceComponent },
  { path: 'edit/:id', component: EditFragranceComponent },
  // {path: 'details/:id'}
];

@NgModule({
  imports: [
    RouterModule.forChild(fragranceRoutes),
  ],
  exports: [
    RouterModule
  ]
})
export class FragranceRoutingModule { }