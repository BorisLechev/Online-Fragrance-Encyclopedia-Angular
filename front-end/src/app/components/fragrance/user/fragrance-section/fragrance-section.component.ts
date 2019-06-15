import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import FragranceCard from 'src/app/components/shared/models/FragranceCard';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import FragranceModel from 'src/app/components/shared/models/Fragrance';

@Component({
  selector: 'app-fragrance-section',
  templateUrl: './fragrance-section.component.html',
  styleUrls: ['./fragrance-section.component.scss']
})
export class FragranceSectionComponent implements OnInit, OnDestroy {
  // fragrances$: Observable<FragranceCard[]>;
  private fragrancesToView: FragranceCard[];
  private fragrances: FragranceCard[];
  private fragrances$: Subscription;
  private typedFragrance: string;

  constructor(private fragranceService: FragranceService) { }

  ngOnInit() {
    // this.fragrances$ = this.fragranceService.allFragrances();
    this.fragrances$ = this.fragranceService.allFragrances().subscribe((data) => {
      this.fragrancesToView = data;
    });
  }

  searchChange(event) {
    this.typedFragrance = event.target.value;
    this.fragrances$ = this.fragranceService.allFragrances().subscribe((fragrances) => {
      this.fragrances = fragrances;
      this.fragrancesToView = this.fragrances.filter(fragrance => fragrance.name.toLowerCase().includes(this.typedFragrance.toLowerCase()));
    });
  }

  ngOnDestroy() {
    this.fragrances$.unsubscribe();
  }
}