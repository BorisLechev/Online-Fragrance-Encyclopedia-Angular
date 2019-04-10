import { Component, OnInit, Input } from '@angular/core';
import FragranceCard from 'src/app/core/models/FragranceCard';
import { AuthService } from 'src/app/core/services/auth/auth.service';

@Component({
  selector: 'app-fragrance-card',
  templateUrl: './fragrance-card.component.html',
  styleUrls: ['./fragrance-card.component.css']
})
export class FragranceCardComponent implements OnInit {
  @Input('fragrance')
  fragrance: FragranceCard;

  constructor(public authService: AuthService) { }

  ngOnInit() {
  }

}
