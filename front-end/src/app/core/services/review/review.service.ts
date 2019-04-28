import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ReviewInfo } from '../../../components/shared/models/ReviewInfo';

const baseUrl = 'http://localhost:9999/review';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {

  constructor(private http: HttpClient) { }

  createReview(data: object, id: string) {
    return this.http.post(baseUrl + `/create/${id}`, data);
  }

  getAllForFragrance(id: string) {
    return this.http.get<ReviewInfo[]>(baseUrl + `/fragrance/${id}`);
  }

  deleteReview(id: string) {
    return this.http.delete(baseUrl + `/delete/${id}`);
  }
}