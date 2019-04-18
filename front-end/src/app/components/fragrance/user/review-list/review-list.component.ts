import { Component, Input } from '@angular/core';
import { ReviewInfo } from 'src/app/components/shared/models/ReviewInfo';

@Component({
  selector: 'app-review-list',
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.css']
})
export class ReviewListComponent {
  @Input() review: ReviewInfo;
  
}
