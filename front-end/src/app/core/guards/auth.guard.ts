import { Router, CanLoad, Route, UrlSegment } from '@angular/router';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanLoad { // ctrl + click CanActivate
    constructor(private authService: AuthService, private router: Router, private toastr: ToastrService) { }

    canLoad(route: Route, segments: UrlSegment[]) {
        if (this.authService.isAuthenticated()) {
            return true;
        }

        this.router.navigate(['/login']);
        this.toastr.warning('Please, sign in.');
        return false;
    }
}