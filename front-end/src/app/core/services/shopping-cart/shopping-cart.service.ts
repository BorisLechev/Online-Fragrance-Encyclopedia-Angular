import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { ShoppingCartState } from 'src/app/components/shared/models/ShoppingCartState';
import { OrderedProduct } from 'src/app/components/shared/models/OrderedProduct';

const baseUrl = 'http://localhost:9999/order';

@Injectable({
  providedIn: 'root'
})
export class ShoppingCartService {

  state = {
    productList: []
  };

  // tslint:disable-next-line: variable-name
  private _shoppingCart: BehaviorSubject<ShoppingCartState> = new BehaviorSubject(this.state);

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  select<T>(selector: (state: ShoppingCartState) => T) {
    return this._shoppingCart.pipe(map(selector));
  }

  update(actionReducer: (state: ShoppingCartState) => Partial<ShoppingCartState>) {
    //ще създаде обект и ще вземе стойностите от state и от newState
    this.state = Object.assign({}, this.state, actionReducer(this.state));
    this._shoppingCart.next(this.state);
  }

  orderProduct(data: OrderedProduct[]) {
    return this.http
    .post(baseUrl + '/create', data)
    .subscribe(() => {
      this.router.navigate(['/home']);
    });
  }

  getUserOrders() {
    return this.http.get<OrderedProduct[]>(baseUrl + `/myOrders`);
  }
}