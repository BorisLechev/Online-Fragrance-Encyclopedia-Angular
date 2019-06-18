import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import FragranceModel from 'src/app/components/shared/models/Fragrance';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';
import { ReviewInfo } from 'src/app/components/shared/models/ReviewInfo';
import { ReviewService } from 'src/app/core/services/review/review.service';
import { AuthService } from 'src/app/core/services/auth/auth.service';

@Component({
  selector: 'app-fragrance-details',
  templateUrl: './fragrance-details.component.html',
  styleUrls: ['./fragrance-details.component.scss']
})
export class FragranceDetailsComponent implements OnInit, OnDestroy {
  private fragrance: any;
  private fragrances$: Subscription;
  private reviews$: Observable<ReviewInfo[]>;
  private review$: Subscription;
  private id: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fragranceService: FragranceService,
    private reviewService: ReviewService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];

    this.fragrances$ = this.fragranceService
      .getDetails(this.id)
      .subscribe((data) => {
        this.fragrance = data['fragrance'];
      });

    this.reviews$ = this.reviewService.getAllForFragrance(this.id);
  }

  submitReview(body: Object) {
    this.review$ = this.reviewService
      .createReview(body, this.id)
      .subscribe((data) => {
        this.loadReviews();
      });
  }

  deleteReview(id: string) {
    this.review$ = this.reviewService
      .deleteReview(id)
      .subscribe((data) => {
        this.loadReviews();
      });
  }

  onLikeButtonClick() {
    this.fragranceService.likeFragrance(this.id, this.authService.getUsername());
    this.fragrances$ = this.fragranceService
    .getDetails(this.id)
    .subscribe((data) => {
      this.fragrance = data['fragrance'];
    });
  }

  onUnlikeButtonClick() {
    this.fragranceService.unlikeFragrance(this.id, this.authService.getUsername());
    this.fragrances$ = this.fragranceService
    .getDetails(this.id)
    .subscribe((data) => {
      this.fragrance = data['fragrance'];
    });
  }

  loadReviews() {
    this.reviews$ = this.reviewService.getAllForFragrance(this.id);
  }

  ngOnDestroy() {
    if (this.fragrances$) {
      this.fragrances$.unsubscribe();
    }

    if (this.review$) {
      this.review$.unsubscribe();
    }
  }
}