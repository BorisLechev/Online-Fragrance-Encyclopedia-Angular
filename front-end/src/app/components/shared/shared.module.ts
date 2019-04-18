import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ArchitectureComponent } from './architecture/architecture.component';
import { SidenavComponent } from './navigation/sidenav/sidenav.component';
import { ToolbarComponent } from './navigation/toolbar/toolbar.component';
import { FooterComponent } from './footer/footer.component';
import { MaterialModule } from 'src/app/material.module';
import { ScrollDirective } from './navigation/toolbar/scroll.directive';

@NgModule({
  declarations: [
    ArchitectureComponent,
    SidenavComponent,
    ToolbarComponent,
    FooterComponent,
    ScrollDirective,
  ],
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FlexLayoutModule
  ],
  exports: [
    ArchitectureComponent
  ]
})
export class SharedModule { }
