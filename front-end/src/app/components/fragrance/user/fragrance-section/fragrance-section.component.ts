import { Component, OnInit } from '@angular/core';
import FragranceCard from 'src/app/components/shared/models/FragranceCard';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import { Observable } from 'rxjs';
import { map, filter, retry } from 'rxjs/operators';

@Component({
  selector: 'app-fragrance-section',
  templateUrl: './fragrance-section.component.html',
  styleUrls: ['./fragrance-section.component.css']
})
export class FragranceSectionComponent implements OnInit {
  // fragrances$: Observable<FragranceCard[]>;
  fragrancesToView: FragranceCard[];
  fragrances: FragranceCard[];
  typedFragrance: string = '';

  constructor(private fragranceService: FragranceService) { }

  ngOnInit() {
    // this.fragrances$ = this.fragranceService.allFragrances();
    this.fragranceService.allFragrances().subscribe((data) => {
      this.fragrancesToView = data;
    });
  }

  searchChange(event) {
    this.typedFragrance = event.target.value;
    this.fragranceService.allFragrances().subscribe((fragrances) => {
      this.fragrances = fragrances;
      this.fragrancesToView = this.fragrances.filter(fragrance => fragrance.name.toLowerCase().includes(this.typedFragrance.toLowerCase()));
    });
  }
}