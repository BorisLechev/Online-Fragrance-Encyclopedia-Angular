import { Component, Input, EventEmitter, Output, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import { ShoppingCartService } from 'src/app/core/services/shopping-cart/shopping-cart.service';
import FragranceModel from 'src/app/components/shared/models/Fragrance';

@Component({
  selector: 'app-fragrance-card',
  templateUrl: './fragrance-card.component.html',
  styleUrls: ['./fragrance-card.component.scss']
})
export class FragranceCardComponent implements OnInit {
  @Input('fragrance')
  fragrance: FragranceModel;

  constructor(
    public authService: AuthService,
    private fragranceService: FragranceService,
    private shoppingCartService: ShoppingCartService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
  }

  addToCart() {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/home']);
    }

    this.shoppingCartService.update((state) => ({ productList: state.productList.concat({_id: this.fragrance._id, productName: this.fragrance.name, productImage: this.fragrance.imageUrl, price: this.fragrance.price, quantity: 1, ingredients: this.fragrance.topNotes})}));
    this.router.navigate(['/user/cart']);
  }

  deleteFragrance(id: string) {
    this.fragranceService
      .deleteFragrance(id)
      .subscribe((data) => {
        this.router.navigate(['/home']);
        this.toastr.success(data['message']);
      });
  }

  editFragrance() {
    this.router.navigate([`/admin/fragrance/edit/${this.fragrance._id}`]);
  }

  fragranceDetails() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate([`/user/fragrance/details/${this.fragrance._id}`]);
    } else {
      this.toastr.warning('Please, sign in.');
    }
  }
}