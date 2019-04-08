import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginUrl = 'http://localhost:9999/auth/login';
  private readonly signUpUrl = 'http://localhost:9999/auth/signup';

  constructor(private http: HttpClient, private router: Router, private toastr: ToastrService) { }

  get token() {
    return localStorage.getItem('token');
  }

  signUp(creadidentials) {
    return this.http.post(this.signUpUrl, creadidentials); // хедърите се закачат в token.interceptor
  }

  login(creadidentials) {
    return this.http.post(this.loginUrl, creadidentials); // хедърите се закачат в token.interceptor
  }

  logout() {
    localStorage.clear();
    this.toastr.success('Successfully logged out.');
    this.router.navigate(['/']);
  }

  isAuthenticated() {
    return this.token !== null;
  }
}
