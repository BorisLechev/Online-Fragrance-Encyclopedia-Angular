import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.css']
})
export class SidenavComponent implements OnInit {

  constructor(public authService: AuthService, private router: Router, private toastr: ToastrService) { }

  ngOnInit() {
  }

  logout() {
    this.authService.logout();
    this.toastr.success('Successfully logged out.');
    this.router.navigate(['/home']);
  }
}
