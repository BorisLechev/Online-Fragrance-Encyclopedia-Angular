import { Component, OnInit } from '@angular/core';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import { Observable } from 'rxjs';
import FragranceCard from '../shared/models/FragranceCard';
import { AuthService } from 'src/app/core/services/auth/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  fragranceNumber: number;
  usersNumber: number;

  constructor(private fragranceService: FragranceService, private authService: AuthService) { }

  ngOnInit() {
    this.fragranceService.getFragrancesNumber().subscribe((data) => {
      this.fragranceNumber = Object.keys(data).length;
    });

    this.authService.getAllUsersNumber().subscribe((data) => {
      this.usersNumber = Object.keys(data).length;
    });
  }

}