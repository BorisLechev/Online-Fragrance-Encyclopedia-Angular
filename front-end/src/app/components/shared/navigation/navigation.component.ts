import { Component, OnInit } from '@angular/core';
import $ from 'jquery';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent implements OnInit {

  constructor(public authService: AuthService, private router: Router, private toastr: ToastrService) { }

  ngOnInit() {
    $(document).ready(function () {
      $(".menu-icon").on("click", function () {
        $("nav ul").toggleClass("showing");
      });
    });

    $(window).on("scroll", function () {
      if ($(window).scrollTop()) {
        $('nav').addClass('black');
      }

      else {
        $('nav').removeClass('black');
      }
    });
  }

  logout() {
    this.authService.logout();
    this.toastr.success('Successfully logged out.');
    this.router.navigate(['/home']);
  }
}
