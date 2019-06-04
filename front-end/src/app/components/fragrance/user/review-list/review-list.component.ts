import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ReviewInfo } from 'src/app/components/shared/models/ReviewInfo';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { ReviewService } from 'src/app/core/services/review/review.service';

@Component({
  selector: 'app-review-list',
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.scss']
})
export class ReviewListComponent {
  @Input() review: ReviewInfo;
  @Output() deleteReviewEmitter = new EventEmitter<Object>();

  constructor(
    private authService: AuthService,
    private reviewService: ReviewService
  ) { }

  deleteReview(id: string) {
    this.deleteReviewEmitter.emit(id);
  }
}