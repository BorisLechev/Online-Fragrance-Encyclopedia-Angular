import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-review-create',
  templateUrl: './review-create.component.html',
  styleUrls: ['./review-create.component.scss']
})
export class ReviewCreateComponent implements OnInit {
  reviewForm: FormGroup;
  @Input() id: string;
  @Output() createReviewEmitter = new EventEmitter<Object>();

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.reviewForm = this.fb.group({
      review: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]]
    });
  }

  get invalid() {
    return this.reviewForm.invalid;
  }

  get f() {
    return this.reviewForm.controls;
  }

  submitReview() {
    const body = this.reviewForm.value;
    
    body['_id'] = this.id;
    body['creatorUsername'] = localStorage.getItem('username');

    this.createReviewEmitter.emit(body);
    this.reviewForm.reset();
  }
}
