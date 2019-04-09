import { Router, CanLoad, Route, UrlSegment } from '@angular/router';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../services/auth/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AdminGuard implements CanLoad { // ctrl + click CanActivate
    constructor(private authService: AuthService, private router: Router, private toastr: ToastrService) { }

    canLoad(route: Route, segments: UrlSegment[]) {
        if (this.authService.isAdmin()) {
            return true;
        }

        this.router.navigate(['/home']);
        this.toastr.warning('You are not an admin.');
        return false;
    }
}