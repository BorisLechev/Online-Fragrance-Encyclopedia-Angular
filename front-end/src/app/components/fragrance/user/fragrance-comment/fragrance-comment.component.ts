import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { ReviewService } from 'src/app/core/services/review/review.service';
import { ReviewInfo } from 'src/app/core/models/ReviewInfo';

@Component({
  selector: 'app-fragrance-comment',
  templateUrl: './fragrance-comment.component.html',
  styleUrls: ['./fragrance-comment.component.css']
})
export class FragranceCommentComponent implements OnInit {
  reviewForm;
  reviews$: Observable<ReviewInfo[]>;
  id: string;

  constructor(
    private fb: FormBuilder,
    private reviewService: ReviewService,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.reviewForm = this.fb.group({
      review: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]]
    });
    
    this.id = this.route.snapshot.params['id'];
    this.reviews$ = this.reviewService.getAllForFragrance(this.id);
  }

  get invalid() {
    return this.reviewForm.invalid;
  }

  get f() {
    return this.reviewForm.controls;
  }

  submitReview() {
    const formValue = this.reviewForm.value;

    this.reviewService
      .createReview(formValue, this.id)
      .subscribe((data) => {
        this.toastr.success(data['message']);
      });

      this.reviewForm.reset();
  }

  loadReviews() {
    this.reviews$ = this.reviewService.getAllForFragrance(this.id);
  }
}