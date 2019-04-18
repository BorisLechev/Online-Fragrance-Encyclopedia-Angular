import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import FragranceModel from 'src/app/components/shared/models/Fragrance';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import { ReviewInfo } from 'src/app/components/shared/models/ReviewInfo';
import { ReviewService } from 'src/app/core/services/review/review.service';

@Component({
  selector: 'app-fragrance-details',
  templateUrl: './fragrance-details.component.html',
  styleUrls: ['./fragrance-details.component.css']
})
export class FragranceDetailsComponent implements OnInit {
  fragrance: FragranceModel[];
  reviews$: Observable<ReviewInfo[]>;
  id: string;

  constructor(
    private route: ActivatedRoute,
    private fragranceService: FragranceService,
    private reviewService: ReviewService,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];

    this.fragranceService
      .getDetails(this.id)
      .subscribe((data) => {
        this.fragrance = data['fragrance'];
      });

    this.reviews$ = this.reviewService.getAllForFragrance(this.id);
  }

  submitReview(body: Object) {
    this.reviewService
      .createReview(body, this.id)
      .subscribe((data) => {
        this.toastr.success(data['message']);
        this.loadReviews();
      });
  }

  loadReviews() {
    this.reviews$ = this.reviewService.getAllForFragrance(this.id);
  }
}
