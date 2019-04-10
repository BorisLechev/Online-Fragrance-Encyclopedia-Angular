import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import FragranceCard from '../../models/FragranceCard';

const baseUrl = 'http://localhost:9999/fragrance';

@Injectable({
  providedIn: 'root'
})
export class FragranceService {

  constructor(private http: HttpClient) { }

  createFragrance(data) {
    return this.http.post(baseUrl + '/create', data);
  }

  allFragrances() {
    return this.http.get<FragranceCard[]>(baseUrl + '/all');
  }
}
