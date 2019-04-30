import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import FragranceCard from '../../../components/shared/models/FragranceCard';
import FragranceModel from '../../../components/shared/models/Fragrance';

const baseUrl = 'http://localhost:9999/fragrance';

@Injectable({
  providedIn: 'root'
})
export class FragranceService {

  constructor(private http: HttpClient) { }

  createFragrance(data: object) {
    return this.http.post(baseUrl + '/create', data);
  }

  editFragrance(data: object, id: string) {
    return this.http.put(baseUrl + `/edit/${id}`, data);
  }

  allFragrances() {
    return this.http.get<FragranceCard[]>(baseUrl + '/all');
  }

  deleteFragrance(id: string) {
    return this.http.delete(baseUrl + `/delete/${id}`);
  }

  getDetails(id: string) {
    return this.http.get<FragranceModel[]>(baseUrl + `/details/${id}`);
  }

  getFragrancesNumber() {
    return this.http.get(baseUrl + '/all');
  }

  likeFragrance(id: string, username: string) {
    return this.http
      .post(baseUrl + `/like/${id}`, { username })
      .subscribe();
  }

  unlikeFragrance(id: string, username: string) {
    return this.http
      .post(baseUrl + `/unlike/${id}`, { username })
      .subscribe();
  }
}
