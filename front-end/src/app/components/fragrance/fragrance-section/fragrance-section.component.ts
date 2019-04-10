import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import FragranceCard from 'src/app/core/models/FragranceCard';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';

@Component({
  selector: 'app-fragrance-section',
  templateUrl: './fragrance-section.component.html',
  styleUrls: ['./fragrance-section.component.css']
})
export class FragranceSectionComponent implements OnInit {
  fragrances$: Observable<FragranceCard[]>;

  constructor(private fragranceService: FragranceService) { }

  ngOnInit() {
    this.fragrances$ = this.fragranceService.allFragrances();
  }

}
