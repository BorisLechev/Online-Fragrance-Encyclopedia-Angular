import { Component, OnInit } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { ShoppingCart } from 'src/app/components/shared/models/ShoppingCart';
import { ShoppingCartService } from 'src/app/core/services/shopping-cart/shopping-cart.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.scss']
})
export class ShoppingCartComponent implements OnInit {
  
  productList$: Observable<ShoppingCart[]>;
  productList: Subscription;
  totalSum: number;

  constructor(private shoppingCartService: ShoppingCartService) {
    this.productList$ = shoppingCartService.select(state => state.productList)
  }

  ngOnInit() {
    let sum = 0;
    this.productList = this.productList$.subscribe(product => {
      product.map(pr => {
        sum += pr.price * pr.quantity;
        this.totalSum = sum;
      });
    });
  }

  onCheckoutButtonClick() {
    const orderedProducts = [];
    
    this.productList = this.productList$.subscribe(product => {
      product.map(pr => {
        orderedProducts.push({
          customerUsername: localStorage.getItem('username'),
          id: pr.quantity,
          imageUrl: pr.productImage,
          productName: pr.productName,
          quantity: pr.quantity,
          price: pr.price
        });
      });
    });

    this.shoppingCartService.orderProduct(orderedProducts);
  }
}