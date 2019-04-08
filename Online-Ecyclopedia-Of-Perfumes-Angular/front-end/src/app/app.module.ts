import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
// import { CreateFragranceComponent } from './components/fragrance/create-fragrance/create-fragrance.component';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { ResponseInterceptor } from './core/interceptors/response.interceptor';
import { TokenInterceptor } from './core/interceptors/token.interceptor';
import { AuthenticateModule } from './components/authentication/authenticate.module';
import { SharedComponentsModule } from './components/shared/shared-components.module';
// import { EditFragranceComponent } from './components/fragrance/edit-fragrance/edit-fragrance.component';

@NgModule({
  declarations: [
    AppComponent,
    // CreateFragranceComponent,
    HomeComponent,
    // EditFragranceComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),
    AuthenticateModule,
    SharedComponentsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ResponseInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
