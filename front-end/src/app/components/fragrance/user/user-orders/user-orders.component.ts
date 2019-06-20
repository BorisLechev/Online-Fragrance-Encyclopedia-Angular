import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShoppingCartService } from 'src/app/core/services/shopping-cart/shopping-cart.service';
import { OrderedProduct } from 'src/app/components/shared/models/OrderedProduct';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-orders',
  templateUrl: './user-orders.component.html',
  styleUrls: ['./user-orders.component.scss']
})
export class UserOrdersComponent implements OnInit {

  private orders$: Observable<OrderedProduct[]>;
  private id: string;
  private orders: OrderedProduct[];

  constructor(
    private shoppingCartService: ShoppingCartService,
    private route: ActivatedRoute
    ) { }

  ngOnInit() {
    // this.id = this.route.snapshot.params['id'];

    this.orders$ = this.shoppingCartService.getUserOrders();
  }
}