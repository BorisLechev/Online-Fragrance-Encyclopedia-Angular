import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly signInUrl = 'http://localhost:9999/auth/login';
  private readonly signUpUrl = 'http://localhost:9999/auth/signup';

  constructor(private http: HttpClient, private router: Router) { }

  get token() {
    return localStorage.getItem('token');
  }

  signUp(creadidentials) {
    return this.http.post(this.signUpUrl, creadidentials); // хедърите се закачат в token.interceptor
  }

  signIn(creadidentials) {
    return this.http.post(this.signInUrl, creadidentials); // хедърите се закачат в token.interceptor
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  isAuthenticated() {
    return window.localStorage.length > 0  && this.token !== null && (window.localStorage.getItem("roles") === 'User'
    || window.localStorage.getItem("roles") === 'Admin');
  }

  isAdmin() {
    return window.localStorage.length > 0  && this.token !== null && window.localStorage.getItem("roles") === 'Admin';
  }
}