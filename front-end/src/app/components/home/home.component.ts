import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import { AuthService } from 'src/app/core/services/auth/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  private fragranceNumber: number;
  private usersNumber: number;
  private getFragrancesNumber$: Subscription;
  private getAllUsersNumber$: Subscription;

  constructor(
    private fragranceService: FragranceService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.getFragrancesNumber$ = this.fragranceService.getFragrancesNumber().subscribe((data) => {
      this.fragranceNumber = Object.keys(data).length;
    });

    this.getAllUsersNumber$ = this.authService.getAllUsersNumber().subscribe((data) => {
      this.usersNumber = Object.keys(data).length;
    });
  }

  ngOnDestroy() {
    this.getFragrancesNumber$.unsubscribe();
    this.getAllUsersNumber$.unsubscribe();
  }
}