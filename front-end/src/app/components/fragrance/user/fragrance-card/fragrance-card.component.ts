import { Component, Input, EventEmitter, Output, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import FragranceCard from 'src/app/components/shared/models/FragranceCard';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { FragranceService } from 'src/app/core/services/fragrance/fragrance.service';

@Component({
  selector: 'app-fragrance-card',
  templateUrl: './fragrance-card.component.html',
  styleUrls: ['./fragrance-card.component.scss']
})
export class FragranceCardComponent implements OnInit {
  @Input('fragrance')
  fragrance: FragranceCard;

  constructor(
    public authService: AuthService,
    private fragranceService: FragranceService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
  }

  deleteFragrance(id: string) {
    this.fragranceService
      .deleteFragrance(id)
      .subscribe((data) => {
        this.router.navigate(['/home']);
        this.toastr.success(data['message']);
      });
  }

  editFragrance() {
    this.router.navigate([`/admin/fragrance/edit/${this.fragrance._id}`]);
  }

  fragranceDetails() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate([`/user/fragrance/details/${this.fragrance._id}`]);
    } else {
      this.toastr.warning('Please, sign in.');
    }
  }
}