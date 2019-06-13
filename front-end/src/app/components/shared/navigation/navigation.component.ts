import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/core/services/auth/auth.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  openSidebar() {
    document.getElementById('sidebar-container').style.width = '18rem';
    document.getElementById('sidebar').style.marginLeft = '18rem';
    document.getElementById('open-icon').style.display = 'none';
  }
  
  closeSidebar() {
    document.getElementById('sidebar-container').style.width = '0';
    document.getElementById('sidebar').style.marginLeft = '0';
    document.getElementById('open-icon').style.display = 'block';
  }

  logout() {
    this.authService.logout();
    this.toastr.success('Successfully logged out.');
    this.router.navigate(['/home']);
  }
}