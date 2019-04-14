import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlexLayoutModule } from '@angular/flex-layout';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ResponseInterceptor } from './core/interceptors/response.interceptor';
import { TokenInterceptor } from './core/interceptors/token.interceptor';
import { AuthenticateModule } from './components/authentication/authenticate.module';
import { HomeModule } from './components/home/home-module/home.module';
import { MaterialModule } from './material.module';
import { ToolbarComponent } from './components/shared/navigation/toolbar/toolbar.component';
import { SidenavComponent } from './components/shared/navigation/sidenav/sidenav.component';
import { FooterComponent } from './components/shared/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    ToolbarComponent,
    SidenavComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule, // за toolbar и sidenav
    FlexLayoutModule, // за toolbar и sidenav
    HttpClientModule,
    AppRoutingModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),
    AuthenticateModule,
    HomeModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ResponseInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
