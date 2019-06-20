import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { ResponseInterceptor } from './interceptors/response.interceptor';
import { TokenInterceptor } from './interceptors/token.interceptor';
import { AuthService } from './services/auth/auth.service';
import { FragranceService } from './services/fragrance/fragrance.service';
import { ReviewService } from './services/review/review.service';
import { ShoppingCartService } from './services/shopping-cart/shopping-cart.service';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ResponseInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
    AdminGuard,
    AuthGuard,
    ResponseInterceptor,
    TokenInterceptor,
    AuthService,
    FragranceService,
    ReviewService,
    ShoppingCartService
  ],
  exports: []
})
export class CoreModule { }