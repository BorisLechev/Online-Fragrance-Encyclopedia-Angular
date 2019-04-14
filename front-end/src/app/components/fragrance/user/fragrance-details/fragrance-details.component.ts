import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import FragranceModel from 'src/app/core/models/Fragrance';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';

@Component({
  selector: 'app-fragrance-details',
  templateUrl: './fragrance-details.component.html',
  styleUrls: ['./fragrance-details.component.css']
})
export class FragranceDetailsComponent implements OnInit {
  fragrance: FragranceModel[];

  constructor(private route: ActivatedRoute, private fragranceService: FragranceService) { }

  ngOnInit() {
    this.route.params.subscribe((data) => {
      const id = data['id'];

      this.fragranceService
        .getDetails(id)
        .subscribe((data) => {
          this.fragrance = data['fragrance'];
        });
    });
  }

}
